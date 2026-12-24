import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import { auth, isFirebaseConfigured } from '../firebase/config';
import {
  subscribePublicCollections,
  subscribeAdminCollections,
  seedFirestoreIfNeeded,
  getBookingByIdFromFirestore,
  createBookingInFirestore,
  updateBookingStatusInFirestore,
  deleteBookingInFirestore,
  saveServiceInFirestore,
  deleteServiceInFirestore,
  saveTestimonialInFirestore,
  deleteTestimonialInFirestore,
  saveBlogPostInFirestore,
  deleteBlogPostInFirestore,
  saveSettingsInFirestore,
  createContactMessageInFirestore,
  createNewsletterSubscriberInFirestore,
} from '../firebase/firestoreService';
import { SEED_DATA } from '../utils/seedData';
import { generateUniqueId, slugify } from '../utils/helpers';
import { normalizePhone } from '../utils/validation';
import { sendBookingEmailNotification } from '../services/emailService';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [services, setServices] = useState(SEED_DATA.services);
  const [testimonials, setTestimonials] = useState(SEED_DATA.testimonials);
  const [blogPosts, setBlogPosts] = useState(SEED_DATA.blogPosts);
  const [settings, setSettings] = useState(SEED_DATA.adminSettings);

  // Admin-only collections (populated once Firebase Auth verifies admin login)
  const [customers, setCustomers] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [contactMessages, setContactMessages] = useState([]);
  const [newsletterSubscribers, setNewsletterSubscribers] = useState([]);

  const [adminSession, setAdminSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [dataLoading, setDataLoading] = useState(true);
  const [toasts, setToasts] = useState([]);

  // Toast helpers
  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success') => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      setTimeout(() => removeToast(id), 4200);
    },
    [removeToast]
  );

  // Observe Firebase Auth state
  useEffect(() => {
    if (!isFirebaseConfigured || !auth) {
      setAuthLoading(false);
      return undefined;
    }

    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) {
        setAdminSession({
          uid: user.uid,
          email: user.email,
          name: user.displayName || 'AutoCare Admin',
        });
      } else {
        setAdminSession(null);
        setBookings([]);
        setCustomers([]);
        setContactMessages([]);
        setNewsletterSubscribers([]);
      }
      setAuthLoading(false);
    });

    return () => unsubscribe();
  }, []);

  // Subscribe to public Firestore collections in real time
  useEffect(() => {
    if (!isFirebaseConfigured) {
      setDataLoading(false);
      return undefined;
    }

    const unsub = subscribePublicCollections({
      onServices: (list) => {
        if (list.length > 0) setServices(list);
        setDataLoading(false);
      },
      onTestimonials: (list) => {
        if (!adminSession && list.length > 0) setTestimonials(list);
      },
      onBlogPosts: (list) => {
        if (!adminSession && list.length > 0) setBlogPosts(list);
      },
      onSettings: (docData) => {
        if (docData) setSettings({ ...SEED_DATA.adminSettings, ...docData });
      },
    });

    return () => unsub();
  }, [adminSession]);

  // Subscribe to Admin Firestore collections when signed in as Admin
  useEffect(() => {
    if (!isFirebaseConfigured || !adminSession) return undefined;

    // Seed any empty collections safely when Admin signs in
    seedFirestoreIfNeeded(SEED_DATA).catch((err) => {
      console.warn('[Firestore] auto-seed skipped/error:', err?.message);
    });

    const unsub = subscribeAdminCollections({
      onBookings: setBookings,
      onCustomers: setCustomers,
      onAllTestimonials: (list) => {
        if (list.length > 0) setTestimonials(list);
      },
      onAllBlogPosts: (list) => {
        if (list.length > 0) setBlogPosts(list);
      },
      onContactMessages: setContactMessages,
      onNewsletterSubscribers: setNewsletterSubscribers,
    });

    return () => unsub();
  }, [adminSession]);

  // Booking operations (Firestore)
  const createBooking = useCallback(async (payload) => {
    const normalized = normalizePhone(payload.phone);
    const customerId = `CUST_${normalized}`;
    const year = new Date().getFullYear();
    const randomSuffix = `${Math.floor(100 + Math.random() * 900)}${Date.now().toString().slice(-2)}`;
    const bookingId = `AC-${year}-${randomSuffix}`;
    const nowIso = new Date().toISOString();

    const customerPayload = {
      id: customerId,
      name: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: normalized,
      address: payload.address.trim(),
      city: payload.city.trim(),
      pinCode: payload.pinCode.trim(),
      createdAt: nowIso.split('T')[0],
    };

    const newBooking = {
      id: bookingId,
      customerId,
      customerName: payload.fullName.trim(),
      email: payload.email.trim(),
      phone: normalized,
      address: payload.address.trim(),
      city: payload.city.trim(),
      pinCode: payload.pinCode.trim(),
      carBrand: payload.carBrand,
      carModel: payload.carModel.trim(),
      registrationNumber: payload.registrationNumber.toUpperCase().trim(),
      fuelType: payload.fuelType,
      manufacturingYear: String(payload.manufacturingYear),
      serviceCategory: payload.serviceCategory || 'Service Package',
      packageId: payload.packageId || '',
      packageName: payload.packageName || '',
      additionalServices: payload.additionalServices || [],
      preferredDate: payload.preferredDate,
      timeSlot: payload.timeSlot,
      pickupDrop: payload.pickupDrop,
      notes: payload.notes?.trim() || '',
      estimatedAmount: Number(payload.estimatedAmount) || 0,
      status: 'Booking Confirmed',
      createdAt: nowIso,
    };

    await createBookingInFirestore(newBooking, customerPayload);
    const emailNotification = await sendBookingEmailNotification({
      event: 'created',
      bookingId: newBooking.id,
      phone: newBooking.phone,
    });
    return { ...newBooking, emailNotification };
  }, []);

  const getBookingById = useCallback(async (id) => {
    return getBookingByIdFromFirestore(id);
  }, []);

  const updateBookingStatus = useCallback(
    async (bookingId, status, options = {}) => {
      await updateBookingStatusInFirestore(bookingId, status);
      const emailNotification = await sendBookingEmailNotification({
        event: 'status_updated',
        bookingId,
        expectedStatus: status,
        phone: options.phone,
      });

      if (emailNotification?.sent) {
        showToast(
          `Booking ${bookingId} updated to "${status}" & email sent to ${
            emailNotification.recipient || 'customer'
          }.`,
          'success'
        );
      } else if (emailNotification?.error) {
        showToast(
          `Booking ${bookingId} updated to "${status}", but email notification failed: ${emailNotification.error}`,
          'info'
        );
      } else {
        showToast(`Booking ${bookingId} updated to "${status}".`, 'success');
      }

      return { emailNotification };
    },
    [showToast]
  );

  const resendBookingEmail = useCallback(
    async (bookingId) => {
      const emailNotification = await sendBookingEmailNotification({
        event: 'resend',
        bookingId,
      });

      if (emailNotification?.sent) {
        showToast(
          `Booking email for ${bookingId} sent to ${emailNotification.recipient || 'customer'}.`,
          'success'
        );
      } else if (emailNotification?.skipped) {
        showToast(
          emailNotification.reason || 'Email notifications are not configured yet.',
          'info'
        );
      } else {
        showToast(emailNotification?.error || 'Failed to send booking email.', 'error');
      }

      return emailNotification;
    },
    [showToast]
  );

  const sendTestNotificationEmail = useCallback(
    async (toEmail) => {
      const emailNotification = await sendBookingEmailNotification({
        event: 'test',
        toEmail,
      });

      if (emailNotification?.sent) {
        showToast(
          `Test email delivered to ${emailNotification.recipient || toEmail}!`,
          'success'
        );
      } else if (emailNotification?.skipped) {
        showToast(
          emailNotification.reason || 'Email notifications are not configured yet.',
          'info'
        );
      } else {
        showToast(emailNotification?.error || 'Failed to send test email.', 'error');
      }

      return emailNotification;
    },
    [showToast]
  );

  const deleteBooking = useCallback(
    async (bookingId) => {
      await deleteBookingInFirestore(bookingId);
      showToast(`Booking ${bookingId} deleted.`, 'info');
    },
    [showToast]
  );

  // Services CRUD
  const addService = useCallback(
    async (serviceData) => {
      const id = generateUniqueId(
        'srv',
        services.map((s) => s.id)
      );
      const baseSlug = slugify(serviceData.title);
      const slugExists = services.some((s) => s.slug === baseSlug);
      const newService = {
        ...serviceData,
        id,
        slug: slugExists ? `${baseSlug}-${Date.now().toString().slice(-3)}` : baseSlug,
        price: Number(serviceData.price) || 999,
      };
      await saveServiceInFirestore(newService);
      showToast(`Service "${newService.title}" added.`, 'success');
      return newService;
    },
    [services, showToast]
  );

  const updateService = useCallback(
    async (id, updatedFields) => {
      const current = services.find((s) => s.id === id) || {};
      const next = {
        ...current,
        ...updatedFields,
        id,
        price: Number(updatedFields.price ?? current.price),
      };
      await saveServiceInFirestore(next);
      showToast('Service updated successfully.', 'success');
    },
    [services, showToast]
  );

  const deleteService = useCallback(
    async (id) => {
      await deleteServiceInFirestore(id);
      showToast('Service removed.', 'info');
    },
    [showToast]
  );

  // Packages update
  const updatePackages = useCallback(
    async (nextPackages) => {
      await saveSettingsInFirestore({ ...settings, packages: nextPackages });
      showToast('Service package pricing updated.', 'success');
    },
    [settings, showToast]
  );

  // Testimonials CRUD
  const addTestimonial = useCallback(
    async (data) => {
      const id = generateUniqueId(
        'test',
        testimonials.map((t) => t.id)
      );
      const entry = {
        ...data,
        id,
        rating: Number(data.rating) || 5,
        enabled: data.enabled !== false,
        createdAt: new Date().toISOString().split('T')[0],
      };
      await saveTestimonialInFirestore(entry);
      showToast('Testimonial added.', 'success');
    },
    [testimonials, showToast]
  );

  const updateTestimonial = useCallback(
    async (id, fields) => {
      const current = testimonials.find((t) => t.id === id) || {};
      const next = { ...current, ...fields, id };
      await saveTestimonialInFirestore(next);
      showToast('Testimonial updated.', 'success');
    },
    [testimonials, showToast]
  );

  const deleteTestimonial = useCallback(
    async (id) => {
      await deleteTestimonialInFirestore(id);
      showToast('Testimonial deleted.', 'info');
    },
    [showToast]
  );

  // Blog CRUD
  const addBlogPost = useCallback(
    async (data) => {
      const id = generateUniqueId(
        'blog',
        blogPosts.map((p) => p.id)
      );
      const baseSlug = slugify(data.title);
      const exists = blogPosts.some((p) => p.slug === baseSlug);
      const post = {
        ...data,
        id,
        slug: exists ? `${baseSlug}-${Date.now().toString().slice(-3)}` : baseSlug,
        date: data.date || new Date().toISOString().split('T')[0],
        published: data.published !== false,
      };
      await saveBlogPostInFirestore(post);
      showToast('Blog article created.', 'success');
    },
    [blogPosts, showToast]
  );

  const updateBlogPost = useCallback(
    async (id, fields) => {
      const current = blogPosts.find((p) => p.id === id) || {};
      const next = { ...current, ...fields, id };
      await saveBlogPostInFirestore(next);
      showToast('Blog article updated.', 'success');
    },
    [blogPosts, showToast]
  );

  const deleteBlogPost = useCallback(
    async (id) => {
      await deleteBlogPostInFirestore(id);
      showToast('Blog article deleted.', 'info');
    },
    [showToast]
  );

  // Contact & Newsletter
  const submitContactMessage = useCallback(
    async (data) => {
      const id = `MSG-${Date.now().toString().slice(-6)}-${Math.floor(10 + Math.random() * 90)}`;
      const entry = {
        ...data,
        id,
        createdAt: new Date().toISOString(),
      };
      await createContactMessageInFirestore(entry);
      showToast('Thank you! Your message has been received.', 'success');
      return entry;
    },
    [showToast]
  );

  const subscribeNewsletter = useCallback(
    async (email) => {
      const clean = email.trim().toLowerCase();
      const docId = `sub_${clean.replace(/[^a-z0-9]/g, '_')}`;
      try {
        await createNewsletterSubscriberInFirestore({
          id: docId,
          email: clean,
          subscribedAt: new Date().toISOString(),
        });
        showToast('Subscribed successfully! Welcome to AutoCare.', 'success');
        return true;
      } catch (err) {
        if (err?.code === 'permission-denied') {
          showToast('You are already subscribed to AutoCare updates!', 'info');
          return false;
        }
        showToast('Subscription failed. Please try again.', 'error');
        return false;
      }
    },
    [showToast]
  );

  // Settings & Firebase Auth
  const updateSettings = useCallback(
    async (nextSettings) => {
      await saveSettingsInFirestore({ ...settings, ...nextSettings });
      showToast('Website settings saved to Firestore and applied live.', 'success');
    },
    [settings, showToast]
  );

  const seedDemoData = useCallback(async () => {
    const res = await seedFirestoreIfNeeded(SEED_DATA);
    if (res.seeded.length) {
      showToast(`Seeded Firestore collections: ${res.seeded.join(', ')}`, 'success');
    } else {
      showToast('All Firestore collections already have data.', 'info');
    }
    return res;
  }, [showToast]);

  const exportFirestoreDataToJSON = useCallback(() => {
    return JSON.stringify(
      {
        exportedAt: new Date().toISOString(),
        source: 'Firebase Cloud Firestore (autocare-38f12)',
        data: {
          bookings,
          customers,
          services,
          testimonials,
          blogPosts,
          contactMessages,
          newsletterSubscribers,
          adminSettings: settings,
        },
      },
      null,
      2
    );
  }, [
    bookings,
    customers,
    services,
    testimonials,
    blogPosts,
    contactMessages,
    newsletterSubscribers,
    settings,
  ]);

  const loginAdmin = useCallback(
    async (email, password) => {
      if (!auth) {
        showToast('Firebase Auth is not configured.', 'error');
        return false;
      }
      try {
        await signInWithEmailAndPassword(auth, email.trim(), password);
        showToast('Signed in to AutoCare Admin (Firebase Auth)!', 'success');
        return true;
      } catch (err) {
        const msg =
          err?.code === 'auth/invalid-credential' || err?.code === 'auth/wrong-password' || err?.code === 'auth/user-not-found'
            ? 'Invalid admin email or password.'
            : err?.message || 'Sign-in failed.';
        showToast(msg, 'error');
        return false;
      }
    },
    [showToast]
  );

  const logoutAdmin = useCallback(async () => {
    if (!auth) return;
    await signOut(auth);
    showToast('Signed out of Admin Dashboard.', 'info');
  }, [showToast]);

  const value = useMemo(
    () => ({
      services,
      packages: settings?.packages || SEED_DATA.adminSettings.packages,
      testimonials,
      blogPosts,
      customers,
      bookings,
      contactMessages,
      newsletterSubscribers,
      settings,
      adminSession,
      authLoading,
      dataLoading,
      toasts,
      showToast,
      removeToast,
      createBooking,
      getBookingById,
      updateBookingStatus,
      resendBookingEmail,
      sendTestNotificationEmail,
      deleteBooking,
      addService,
      updateService,
      deleteService,
      updatePackages,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      submitContactMessage,
      subscribeNewsletter,
      updateSettings,
      seedDemoData,
      exportFirestoreDataToJSON,
      loginAdmin,
      logoutAdmin,
    }),
    [
      services,
      testimonials,
      blogPosts,
      customers,
      bookings,
      contactMessages,
      newsletterSubscribers,
      settings,
      adminSession,
      authLoading,
      dataLoading,
      toasts,
      showToast,
      removeToast,
      createBooking,
      getBookingById,
      updateBookingStatus,
      resendBookingEmail,
      sendTestNotificationEmail,
      deleteBooking,
      addService,
      updateService,
      deleteService,
      updatePackages,
      addTestimonial,
      updateTestimonial,
      deleteTestimonial,
      addBlogPost,
      updateBlogPost,
      deleteBlogPost,
      submitContactMessage,
      subscribeNewsletter,
      updateSettings,
      seedDemoData,
      exportFirestoreDataToJSON,
      loginAdmin,
      logoutAdmin,
    ]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
