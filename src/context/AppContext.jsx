import { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import {
  STORAGE_KEYS,
  getStorageItem,
  setStorageItem,
  removeStorageItem,
  initializeStorageWithSeed,
} from '../utils/storage';
import { SEED_DATA } from '../utils/seedData';
import { generateBookingId, generateUniqueId, slugify } from '../utils/helpers';
import { normalizePhone } from '../utils/validation';

const AppContext = createContext(null);

// Initialize once synchronously before initial state reads so first paint has real data
initializeStorageWithSeed(SEED_DATA);

export function AppProvider({ children }) {
  const [services, setServices] = useState(() =>
    getStorageItem(STORAGE_KEYS.SERVICES, SEED_DATA.services)
  );
  const [testimonials, setTestimonials] = useState(() =>
    getStorageItem(STORAGE_KEYS.TESTIMONIALS, SEED_DATA.testimonials)
  );
  const [blogPosts, setBlogPosts] = useState(() =>
    getStorageItem(STORAGE_KEYS.BLOG_POSTS, SEED_DATA.blogPosts)
  );
  const [customers, setCustomers] = useState(() =>
    getStorageItem(STORAGE_KEYS.CUSTOMERS, SEED_DATA.customers)
  );
  const [bookings, setBookings] = useState(() =>
    getStorageItem(STORAGE_KEYS.BOOKINGS, SEED_DATA.bookings)
  );
  const [contactMessages, setContactMessages] = useState(() =>
    getStorageItem(STORAGE_KEYS.CONTACT_MESSAGES, SEED_DATA.contactMessages)
  );
  const [newsletterSubscribers, setNewsletterSubscribers] = useState(() =>
    getStorageItem(STORAGE_KEYS.NEWSLETTER_SUBSCRIBERS, SEED_DATA.newsletterSubscribers)
  );
  const [settings, setSettings] = useState(() =>
    getStorageItem(STORAGE_KEYS.ADMIN_SETTINGS, SEED_DATA.adminSettings)
  );
  const [adminSession, setAdminSession] = useState(() =>
    getStorageItem(STORAGE_KEYS.ADMIN_SESSION, null)
  );
  const [toasts, setToasts] = useState([]);

  // Persist changes back to LocalStorage immediately
  useEffect(() => {
    setStorageItem(STORAGE_KEYS.SERVICES, services);
  }, [services]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.TESTIMONIALS, testimonials);
  }, [testimonials]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.BLOG_POSTS, blogPosts);
  }, [blogPosts]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.CUSTOMERS, customers);
  }, [customers]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.BOOKINGS, bookings);
  }, [bookings]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.CONTACT_MESSAGES, contactMessages);
  }, [contactMessages]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.NEWSLETTER_SUBSCRIBERS, newsletterSubscribers);
  }, [newsletterSubscribers]);

  useEffect(() => {
    setStorageItem(STORAGE_KEYS.ADMIN_SETTINGS, settings);
  }, [settings]);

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

  // Booking CRUD
  const createBooking = useCallback(
    (payload) => {
      const normalized = normalizePhone(payload.phone);
      const existingCustomer = customers.find(
        (c) =>
          normalizePhone(c.phone) === normalized ||
          c.email.toLowerCase() === String(payload.email || '').toLowerCase()
      );

      let customerId = existingCustomer?.id;
      if (!customerId) {
        customerId = generateUniqueId(
          'CUST',
          customers.map((c) => c.id)
        );
        const newCustomer = {
          id: customerId,
          name: payload.fullName.trim(),
          email: payload.email.trim(),
          phone: normalized,
          address: payload.address.trim(),
          city: payload.city.trim(),
          pinCode: payload.pinCode.trim(),
          createdAt: new Date().toISOString().split('T')[0],
        };
        setCustomers((prev) => [newCustomer, ...prev]);
      } else {
        setCustomers((prev) =>
          prev.map((c) =>
            c.id === customerId
              ? {
                  ...c,
                  name: payload.fullName.trim(),
                  email: payload.email.trim(),
                  address: payload.address.trim(),
                  city: payload.city.trim(),
                  pinCode: payload.pinCode.trim(),
                }
              : c
          )
        );
      }

      const bookingId = generateBookingId(bookings);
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
        manufacturingYear: payload.manufacturingYear,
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
        createdAt: new Date().toISOString(),
      };

      setBookings((prev) => [newBooking, ...prev]);
      return newBooking;
    },
    [bookings, customers]
  );

  const updateBookingStatus = useCallback(
    (bookingId, status) => {
      setBookings((prev) =>
        prev.map((b) => (b.id === bookingId ? { ...b, status } : b))
      );
      showToast(`Booking ${bookingId} updated to "${status}".`, 'success');
    },
    [showToast]
  );

  const deleteBooking = useCallback(
    (bookingId) => {
      setBookings((prev) => prev.filter((b) => b.id !== bookingId));
      showToast(`Booking ${bookingId} deleted.`, 'info');
    },
    [showToast]
  );

  // Services CRUD
  const addService = useCallback(
    (serviceData) => {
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
      setServices((prev) => [...prev, newService]);
      showToast(`Service "${newService.title}" added.`, 'success');
      return newService;
    },
    [services, showToast]
  );

  const updateService = useCallback(
    (id, updatedFields) => {
      setServices((prev) =>
        prev.map((s) =>
          s.id === id
            ? { ...s, ...updatedFields, price: Number(updatedFields.price ?? s.price) }
            : s
        )
      );
      showToast('Service updated successfully.', 'success');
    },
    [showToast]
  );

  const deleteService = useCallback(
    (id) => {
      setServices((prev) => prev.filter((s) => s.id !== id));
      showToast('Service removed.', 'info');
    },
    [showToast]
  );

  // Packages update (stored inside admin settings)
  const updatePackages = useCallback(
    (nextPackages) => {
      setSettings((prev) => ({ ...prev, packages: nextPackages }));
      showToast('Service package pricing updated.', 'success');
    },
    [showToast]
  );

  // Testimonials CRUD
  const addTestimonial = useCallback(
    (data) => {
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
      setTestimonials((prev) => [entry, ...prev]);
      showToast('Testimonial added.', 'success');
    },
    [testimonials, showToast]
  );

  const updateTestimonial = useCallback(
    (id, fields) => {
      setTestimonials((prev) =>
        prev.map((t) => (t.id === id ? { ...t, ...fields } : t))
      );
      showToast('Testimonial updated.', 'success');
    },
    [showToast]
  );

  const deleteTestimonial = useCallback(
    (id) => {
      setTestimonials((prev) => prev.filter((t) => t.id !== id));
      showToast('Testimonial deleted.', 'info');
    },
    [showToast]
  );

  // Blog CRUD
  const addBlogPost = useCallback(
    (data) => {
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
      setBlogPosts((prev) => [post, ...prev]);
      showToast('Blog article created.', 'success');
    },
    [blogPosts, showToast]
  );

  const updateBlogPost = useCallback(
    (id, fields) => {
      setBlogPosts((prev) =>
        prev.map((p) => (p.id === id ? { ...p, ...fields } : p))
      );
      showToast('Blog article updated.', 'success');
    },
    [showToast]
  );

  const deleteBlogPost = useCallback(
    (id) => {
      setBlogPosts((prev) => prev.filter((p) => p.id !== id));
      showToast('Blog article deleted.', 'info');
    },
    [showToast]
  );

  // Contact & Newsletter
  const submitContactMessage = useCallback(
    (data) => {
      const id = generateUniqueId(
        'MSG',
        contactMessages.map((m) => m.id)
      );
      const entry = {
        ...data,
        id,
        createdAt: new Date().toISOString(),
      };
      setContactMessages((prev) => [entry, ...prev]);
      showToast('Thank you! Your message has been received.', 'success');
      return entry;
    },
    [contactMessages, showToast]
  );

  const subscribeNewsletter = useCallback(
    (email) => {
      const clean = email.trim().toLowerCase();
      const already = newsletterSubscribers.some(
        (s) => s.email.toLowerCase() === clean
      );
      if (already) {
        showToast('You are already subscribed to AutoCare updates!', 'info');
        return false;
      }
      const id = generateUniqueId(
        'SUB',
        newsletterSubscribers.map((s) => s.id)
      );
      setNewsletterSubscribers((prev) => [
        { id, email: clean, subscribedAt: new Date().toISOString() },
        ...prev,
      ]);
      showToast('Subscribed successfully! Welcome to AutoCare.', 'success');
      return true;
    },
    [newsletterSubscribers, showToast]
  );

  // Settings & Auth
  const updateSettings = useCallback(
    (nextSettings) => {
      setSettings((prev) => ({ ...prev, ...nextSettings }));
      showToast('Website settings saved and applied live.', 'success');
    },
    [showToast]
  );

  const loginAdmin = useCallback(
    (email, password) => {
      if (
        email.trim().toLowerCase() === 'admin@autocare.com' &&
        password === 'Admin@123'
      ) {
        const session = {
          email: 'admin@autocare.com',
          name: 'AutoCare Admin',
          loggedInAt: new Date().toISOString(),
        };
        setStorageItem(STORAGE_KEYS.ADMIN_SESSION, session);
        setAdminSession(session);
        showToast('Welcome back to AutoCare Admin!', 'success');
        return true;
      }
      showToast('Invalid email or password.', 'error');
      return false;
    },
    [showToast]
  );

  const logoutAdmin = useCallback(() => {
    removeStorageItem(STORAGE_KEYS.ADMIN_SESSION);
    setAdminSession(null);
    showToast('Logged out of Admin Dashboard.', 'info');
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
      toasts,
      showToast,
      removeToast,
      createBooking,
      updateBookingStatus,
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
      toasts,
      showToast,
      removeToast,
      createBooking,
      updateBookingStatus,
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
