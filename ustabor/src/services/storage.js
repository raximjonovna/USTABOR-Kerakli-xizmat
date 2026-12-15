const STORAGE_KEYS = {
  USERS: 'ustabor_users',
  CURRENT_USER: 'ustabor_current_user',
  MASTERS: 'ustabor_masters',
  SERVICES: 'ustabor_services',
  CATEGORIES: 'ustabor_categories',
  ORDERS: 'ustabor_orders',
  FAVORITES: 'ustabor_favorites',
  REVIEWS: 'ustabor_reviews',
  CHATS: 'ustabor_chats',
  NOTIFICATIONS: 'ustabor_notifications',
  SETTINGS: 'ustabor_settings',
  LANGUAGE: 'ustabor_language',
  THEME: 'ustabor_theme',
  PROMO_CODES: 'ustabor_promo_codes',
  BANNERS: 'ustabor_banners',
  REGIONS: 'ustabor_regions',
  COMPLAINTS: 'ustabor_complaints',
};

function safeParse(value, fallback) {
  try {
    if (value === null || value === undefined) return fallback;
    return JSON.parse(value);
  } catch {
    return fallback;
  }
}

export const storage = {
  get(key, fallback = null) {
    try {
      const raw = localStorage.getItem(key);
      return safeParse(raw, fallback);
    } catch {
      return fallback;
    }
  },

  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      console.error('Storage set error:', e);
      return false;
    }
  },

  remove(key) {
    try {
      localStorage.removeItem(key);
      return true;
    } catch {
      return false;
    }
  },

  clearAll() {
    Object.values(STORAGE_KEYS).forEach((key) => {
      localStorage.removeItem(key);
    });
  },

  // Convenience methods
  getUsers() {
    return this.get(STORAGE_KEYS.USERS, []);
  },
  setUsers(users) {
    return this.set(STORAGE_KEYS.USERS, users);
  },

  getCurrentUser() {
    return this.get(STORAGE_KEYS.CURRENT_USER, null);
  },
  setCurrentUser(user) {
    return this.set(STORAGE_KEYS.CURRENT_USER, user);
  },
  clearCurrentUser() {
    return this.remove(STORAGE_KEYS.CURRENT_USER);
  },

  getMasters() {
    return this.get(STORAGE_KEYS.MASTERS, []);
  },
  setMasters(masters) {
    return this.set(STORAGE_KEYS.MASTERS, masters);
  },

  getServices() {
    return this.get(STORAGE_KEYS.SERVICES, []);
  },
  setServices(services) {
    return this.set(STORAGE_KEYS.SERVICES, services);
  },

  getCategories() {
    return this.get(STORAGE_KEYS.CATEGORIES, []);
  },
  setCategories(categories) {
    return this.set(STORAGE_KEYS.CATEGORIES, categories);
  },

  getOrders() {
    return this.get(STORAGE_KEYS.ORDERS, []);
  },
  setOrders(orders) {
    return this.set(STORAGE_KEYS.ORDERS, orders);
  },

  getFavorites() {
    return this.get(STORAGE_KEYS.FAVORITES, []);
  },
  setFavorites(favorites) {
    return this.set(STORAGE_KEYS.FAVORITES, favorites);
  },

  getReviews() {
    return this.get(STORAGE_KEYS.REVIEWS, []);
  },
  setReviews(reviews) {
    return this.set(STORAGE_KEYS.REVIEWS, reviews);
  },

  getChats() {
    return this.get(STORAGE_KEYS.CHATS, []);
  },
  setChats(chats) {
    return this.set(STORAGE_KEYS.CHATS, chats);
  },

  getNotifications() {
    return this.get(STORAGE_KEYS.NOTIFICATIONS, []);
  },
  setNotifications(notifications) {
    return this.set(STORAGE_KEYS.NOTIFICATIONS, notifications);
  },

  getSettings() {
    return this.get(STORAGE_KEYS.SETTINGS, {
      siteName: 'USTABOR',
      slogan: 'Kerakli xizmat. Ishonchli usta. Qulay buyurtma.',
      maintenance: false,
      allowRegistration: true,
    });
  },
  setSettings(settings) {
    return this.set(STORAGE_KEYS.SETTINGS, settings);
  },

  getLanguage() {
    return this.get(STORAGE_KEYS.LANGUAGE, 'uz');
  },
  setLanguage(lang) {
    return this.set(STORAGE_KEYS.LANGUAGE, lang);
  },

  getTheme() {
    return this.get(STORAGE_KEYS.THEME, 'light');
  },
  setTheme(theme) {
    return this.set(STORAGE_KEYS.THEME, theme);
  },

  getPromoCodes() {
    return this.get(STORAGE_KEYS.PROMO_CODES, []);
  },
  setPromoCodes(codes) {
    return this.set(STORAGE_KEYS.PROMO_CODES, codes);
  },

  getBanners() {
    return this.get(STORAGE_KEYS.BANNERS, []);
  },
  setBanners(banners) {
    return this.set(STORAGE_KEYS.BANNERS, banners);
  },

  getRegions() {
    return this.get(STORAGE_KEYS.REGIONS, []);
  },
  setRegions(regions) {
    return this.set(STORAGE_KEYS.REGIONS, regions);
  },

  getComplaints() {
    return this.get(STORAGE_KEYS.COMPLAINTS, []);
  },
  setComplaints(complaints) {
    return this.set(STORAGE_KEYS.COMPLAINTS, complaints);
  },
};

export { STORAGE_KEYS };
export default storage;
