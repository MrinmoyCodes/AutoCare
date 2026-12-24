import {
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  onSnapshot,
  writeBatch,
} from 'firebase/firestore';
import { db } from './config';

export const COLLECTIONS = {
  SERVICES: 'services',
  TESTIMONIALS: 'testimonials',
  BLOG_POSTS: 'blogPosts',
  BOOKINGS: 'bookings',
  CUSTOMERS: 'customers',
  CONTACT_MESSAGES: 'contactMessages',
  NEWSLETTER_SUBSCRIBERS: 'newsletterSubscribers',
  SETTINGS: 'settings',
};

export const SETTINGS_DOC_ID = 'site';

function mapSnapshotDocs(snapshot) {
  return snapshot.docs.map((d) => ({ ...d.data(), id: d.id }));
}

export function subscribePublicCollections(callbacks) {
  if (!db) return () => {};

  const unsubs = [];

  unsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.SERVICES),
      (snap) => {
        const list = mapSnapshotDocs(snap).sort((a, b) =>
          String(a.id).localeCompare(String(b.id))
        );
        callbacks.onServices(list);
      },
      (err) => console.error('[Firestore] services listener error:', err)
    )
  );

  const pubTestimonialsQuery = query(
    collection(db, COLLECTIONS.TESTIMONIALS),
    where('enabled', '==', true)
  );
  unsubs.push(
    onSnapshot(
      pubTestimonialsQuery,
      (snap) => {
        const list = mapSnapshotDocs(snap).sort((a, b) =>
          String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
        );
        callbacks.onTestimonials(list);
      },
      (err) => console.error('[Firestore] testimonials listener error:', err)
    )
  );

  const pubBlogQuery = query(
    collection(db, COLLECTIONS.BLOG_POSTS),
    where('published', '==', true)
  );
  unsubs.push(
    onSnapshot(
      pubBlogQuery,
      (snap) => {
        const list = mapSnapshotDocs(snap).sort((a, b) =>
          String(b.date || '').localeCompare(String(a.date || ''))
        );
        callbacks.onBlogPosts(list);
      },
      (err) => console.error('[Firestore] blogPosts listener error:', err)
    )
  );

  unsubs.push(
    onSnapshot(
      doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC_ID),
      (docSnap) => {
        if (docSnap.exists()) {
          callbacks.onSettings(docSnap.data());
        } else {
          callbacks.onSettings(null);
        }
      },
      (err) => console.error('[Firestore] settings listener error:', err)
    )
  );

  return () => unsubs.forEach((u) => u());
}

export function subscribeAdminCollections(callbacks) {
  if (!db) return () => {};

  const unsubs = [];

  unsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.BOOKINGS),
      (snap) => {
        const list = mapSnapshotDocs(snap).sort((a, b) =>
          String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
        );
        callbacks.onBookings(list);
      },
      (err) => console.error('[Firestore] admin bookings listener error:', err)
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.CUSTOMERS),
      (snap) => {
        const list = mapSnapshotDocs(snap).sort((a, b) =>
          String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
        );
        callbacks.onCustomers(list);
      },
      (err) => console.error('[Firestore] admin customers listener error:', err)
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.TESTIMONIALS),
      (snap) => {
        const list = mapSnapshotDocs(snap).sort((a, b) =>
          String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
        );
        callbacks.onAllTestimonials(list);
      },
      (err) => console.error('[Firestore] admin testimonials listener error:', err)
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.BLOG_POSTS),
      (snap) => {
        const list = mapSnapshotDocs(snap).sort((a, b) =>
          String(b.date || '').localeCompare(String(a.date || ''))
        );
        callbacks.onAllBlogPosts(list);
      },
      (err) => console.error('[Firestore] admin blogPosts listener error:', err)
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.CONTACT_MESSAGES),
      (snap) => {
        const list = mapSnapshotDocs(snap).sort((a, b) =>
          String(b.createdAt || '').localeCompare(String(a.createdAt || ''))
        );
        callbacks.onContactMessages(list);
      },
      (err) => console.error('[Firestore] admin contactMessages listener error:', err)
    )
  );

  unsubs.push(
    onSnapshot(
      collection(db, COLLECTIONS.NEWSLETTER_SUBSCRIBERS),
      (snap) => {
        const list = mapSnapshotDocs(snap).sort((a, b) =>
          String(b.subscribedAt || '').localeCompare(String(a.subscribedAt || ''))
        );
        callbacks.onNewsletterSubscribers(list);
      },
      (err) => console.error('[Firestore] admin newsletter listener error:', err)
    )
  );

  return () => unsubs.forEach((u) => u());
}

/**
 * Seeds Firestore collections non-destructively when called by an authenticated Admin.
 * Only populates collections/settings that do not yet have any documents.
 */
export async function seedFirestoreIfNeeded(seedData) {
  if (!db) return { seeded: [] };
  const seeded = [];

  const settingsRef = doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC_ID);
  const settingsSnap = await getDoc(settingsRef);
  if (!settingsSnap.exists()) {
    await setDoc(settingsRef, seedData.adminSettings);
    seeded.push(COLLECTIONS.SETTINGS);
  }

  const collectionPairs = [
    [COLLECTIONS.SERVICES, seedData.services],
    [COLLECTIONS.TESTIMONIALS, seedData.testimonials],
    [COLLECTIONS.BLOG_POSTS, seedData.blogPosts],
    [COLLECTIONS.CUSTOMERS, seedData.customers],
    [COLLECTIONS.BOOKINGS, seedData.bookings],
    [COLLECTIONS.CONTACT_MESSAGES, seedData.contactMessages],
    [COLLECTIONS.NEWSLETTER_SUBSCRIBERS, seedData.newsletterSubscribers],
  ];

  for (const [colName, items] of collectionPairs) {
    const snap = await getDocs(collection(db, colName));
    if (snap.empty && items?.length) {
      const batch = writeBatch(db);
      items.forEach((item) => {
        const docRef = doc(db, colName, item.id);
        batch.set(docRef, item);
      });
      await batch.commit();
      seeded.push(colName);
    }
  }

  return { seeded };
}

export async function getBookingByIdFromFirestore(bookingId) {
  if (!db || !bookingId) return null;
  const cleanId = String(bookingId).trim().toUpperCase();
  const snap = await getDoc(doc(db, COLLECTIONS.BOOKINGS, cleanId));
  if (!snap.exists()) return null;
  return { ...snap.data(), id: snap.id };
}

export async function createBookingInFirestore(bookingPayload, customerPayload) {
  if (!db) throw new Error('Firestore is not initialized.');
  await setDoc(doc(db, COLLECTIONS.BOOKINGS, bookingPayload.id), bookingPayload);

  // Create customer profile if this customer ID does not exist yet (updates remain admin-only)
  try {
    await setDoc(doc(db, COLLECTIONS.CUSTOMERS, customerPayload.id), customerPayload);
  } catch (err) {
    // Expected if customer doc already exists (public update blocked by security rules)
    if (err?.code !== 'permission-denied') {
      console.warn('[Firestore] customer record note:', err?.message);
    }
  }
}

export async function updateBookingStatusInFirestore(bookingId, status) {
  if (!db) throw new Error('Firestore is not initialized.');
  await updateDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId), {
    status,
    updatedAt: new Date().toISOString(),
  });
}

export async function deleteBookingInFirestore(bookingId) {
  if (!db) throw new Error('Firestore is not initialized.');
  await deleteDoc(doc(db, COLLECTIONS.BOOKINGS, bookingId));
}

export async function saveServiceInFirestore(serviceObj) {
  if (!db) throw new Error('Firestore is not initialized.');
  await setDoc(doc(db, COLLECTIONS.SERVICES, serviceObj.id), serviceObj);
}

export async function deleteServiceInFirestore(id) {
  if (!db) throw new Error('Firestore is not initialized.');
  await deleteDoc(doc(db, COLLECTIONS.SERVICES, id));
}

export async function saveTestimonialInFirestore(testimonialObj) {
  if (!db) throw new Error('Firestore is not initialized.');
  await setDoc(doc(db, COLLECTIONS.TESTIMONIALS, testimonialObj.id), testimonialObj);
}

export async function deleteTestimonialInFirestore(id) {
  if (!db) throw new Error('Firestore is not initialized.');
  await deleteDoc(doc(db, COLLECTIONS.TESTIMONIALS, id));
}

export async function saveBlogPostInFirestore(postObj) {
  if (!db) throw new Error('Firestore is not initialized.');
  await setDoc(doc(db, COLLECTIONS.BLOG_POSTS, postObj.id), postObj);
}

export async function deleteBlogPostInFirestore(id) {
  if (!db) throw new Error('Firestore is not initialized.');
  await deleteDoc(doc(db, COLLECTIONS.BLOG_POSTS, id));
}

export async function saveSettingsInFirestore(nextSettings) {
  if (!db) throw new Error('Firestore is not initialized.');
  await setDoc(doc(db, COLLECTIONS.SETTINGS, SETTINGS_DOC_ID), nextSettings, { merge: true });
}

export async function createContactMessageInFirestore(msgObj) {
  if (!db) throw new Error('Firestore is not initialized.');
  await setDoc(doc(db, COLLECTIONS.CONTACT_MESSAGES, msgObj.id), msgObj);
}

export async function createNewsletterSubscriberInFirestore(subObj) {
  if (!db) throw new Error('Firestore is not initialized.');
  await setDoc(doc(db, COLLECTIONS.NEWSLETTER_SUBSCRIBERS, subObj.id), subObj);
}
