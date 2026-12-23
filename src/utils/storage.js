export const STORAGE_KEYS = {
  BOOKINGS: 'autocare_bookings',
  CUSTOMERS: 'autocare_customers',
  SERVICES: 'autocare_services',
  TESTIMONIALS: 'autocare_testimonials',
  BLOG_POSTS: 'autocare_blog_posts',
  CONTACT_MESSAGES: 'autocare_contact_messages',
  NEWSLETTER_SUBSCRIBERS: 'autocare_newsletter_subscribers',
  ADMIN_SETTINGS: 'autocare_admin_settings',
  ADMIN_SESSION: 'autocare_admin_session',
};

/**
 * Safely parse and retrieve a JSON value from LocalStorage.
 * Returns fallback if missing or corrupted.
 */
export function getStorageItem(key, fallback = null) {
  try {
    const raw = window.localStorage.getItem(key);
    if (raw === null || raw === undefined) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch (err) {
    console.warn(`[AutoCare Storage] Failed to read key "${key}", using fallback.`, err);
    return fallback;
  }
}

/**
 * Safely serialize and write a value to LocalStorage.
 */
export function setStorageItem(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (err) {
    console.error(`[AutoCare Storage] Failed to write key "${key}".`, err);
    return false;
  }
}

/**
 * Remove a specific LocalStorage key safely.
 */
export function removeStorageItem(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch (err) {
    console.error(`[AutoCare Storage] Failed to remove key "${key}".`, err);
    return false;
  }
}

/**
 * Ensure all required AutoCare keys exist in LocalStorage without overwriting
 * existing valid user data.
 */
export function initializeStorageWithSeed(seed) {
  const keyMap = [
    [STORAGE_KEYS.SERVICES, seed.services],
    [STORAGE_KEYS.TESTIMONIALS, seed.testimonials],
    [STORAGE_KEYS.BLOG_POSTS, seed.blogPosts],
    [STORAGE_KEYS.CUSTOMERS, seed.customers],
    [STORAGE_KEYS.BOOKINGS, seed.bookings],
    [STORAGE_KEYS.CONTACT_MESSAGES, seed.contactMessages],
    [STORAGE_KEYS.NEWSLETTER_SUBSCRIBERS, seed.newsletterSubscribers],
    [STORAGE_KEYS.ADMIN_SETTINGS, seed.adminSettings],
  ];

  keyMap.forEach(([key, defaultVal]) => {
    const existing = window.localStorage.getItem(key);
    if (existing === null) {
      setStorageItem(key, defaultVal);
      return;
    }
    try {
      const parsed = JSON.parse(existing);
      if (parsed === null || typeof parsed === 'undefined') {
        setStorageItem(key, defaultVal);
      } else if (key === STORAGE_KEYS.ADMIN_SETTINGS && !parsed.packages) {
        // Ensure new settings structure fields merge cleanly without overwriting existing user values
        setStorageItem(key, { ...defaultVal, ...parsed });
      }
    } catch {
      setStorageItem(key, defaultVal);
    }
  });
}

/**
 * Export all AutoCare LocalStorage data (excluding auth session) as a formatted JSON string.
 */
export function exportAllDataToJSON() {
  const payload = {
    exportedAt: new Date().toISOString(),
    version: '1.0',
    data: {
      bookings: getStorageItem(STORAGE_KEYS.BOOKINGS, []),
      customers: getStorageItem(STORAGE_KEYS.CUSTOMERS, []),
      services: getStorageItem(STORAGE_KEYS.SERVICES, []),
      testimonials: getStorageItem(STORAGE_KEYS.TESTIMONIALS, []),
      blogPosts: getStorageItem(STORAGE_KEYS.BLOG_POSTS, []),
      contactMessages: getStorageItem(STORAGE_KEYS.CONTACT_MESSAGES, []),
      newsletterSubscribers: getStorageItem(STORAGE_KEYS.NEWSLETTER_SUBSCRIBERS, []),
      adminSettings: getStorageItem(STORAGE_KEYS.ADMIN_SETTINGS, {}),
    },
  };
  return JSON.stringify(payload, null, 2);
}
