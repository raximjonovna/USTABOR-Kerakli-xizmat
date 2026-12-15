import React, { createContext, useContext, useEffect, useState, useCallback } from 'react';
import storage from '../services/storage';
import { categories as seedCategories, regions as seedRegions, demoUsers, demoMasters, demoOrders, demoReviews, demoNotifications } from '../data/seed';

const AppContext = createContext(null);

export function AppProvider({ children }) {
  const [users, setUsers] = useState([]);
  const [currentUser, setCurrentUser] = useState(null);
  const [masters, setMasters] = useState([]);
  const [categories, setCategories] = useState([]);
  const [orders, setOrders] = useState([]);
  const [favorites, setFavorites] = useState([]);
  const [reviews, setReviews] = useState([]);
  const [chats, setChats] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [regions, setRegions] = useState([]);
  const [theme, setThemeState] = useState('light');
  const [language, setLanguageState] = useState('uz');
  const [initialized, setInitialized] = useState(false);
  const [settings, setSettings] = useState({});

  // Initialize from LocalStorage or seed
  useEffect(() => {
    const init = () => {
      let storedUsers = storage.getUsers();
      let storedMasters = storage.getMasters();
      let storedCategories = storage.getCategories();
      let storedOrders = storage.getOrders();
      let storedReviews = storage.getReviews();
      let storedNotifications = storage.getNotifications();
      let storedRegions = storage.getRegions();
      let storedSettings = storage.getSettings();
      let storedTheme = storage.getTheme();
      let storedLang = storage.getLanguage();
      let storedCurrent = storage.getCurrentUser();
      let storedFavorites = storage.getFavorites();
      let storedChats = storage.getChats();

      if (!storedUsers || storedUsers.length === 0) {
        storedUsers = [...demoUsers, ...demoMasters.map(m => ({
          id: m.userId || m.id,
          email: m.email,
          password: m.password,
          name: m.name,
          phone: m.phone,
          role: 'master',
          avatar: m.avatar,
          createdAt: m.createdAt,
          status: m.status,
        }))];
        storage.setUsers(storedUsers);
      }

      if (!storedMasters || storedMasters.length === 0) {
        storedMasters = demoMasters;
        storage.setMasters(storedMasters);
      }

      if (!storedCategories || storedCategories.length === 0) {
        storedCategories = seedCategories;
        storage.setCategories(storedCategories);
      }

      if (!storedOrders || storedOrders.length === 0) {
        storedOrders = demoOrders;
        storage.setOrders(storedOrders);
      }

      if (!storedReviews || storedReviews.length === 0) {
        storedReviews = demoReviews;
        storage.setReviews(storedReviews);
      }

      if (!storedNotifications || storedNotifications.length === 0) {
        storedNotifications = demoNotifications;
        storage.setNotifications(storedNotifications);
      }

      if (!storedRegions || storedRegions.length === 0) {
        storedRegions = seedRegions;
        storage.setRegions(storedRegions);
      }

      setUsers(storedUsers);
      setMasters(storedMasters);
      setCategories(storedCategories);
      setOrders(storedOrders);
      setReviews(storedReviews);
      setNotifications(storedNotifications);
      setRegions(storedRegions);
      setSettings(storedSettings);
      setFavorites(storedFavorites || []);
      setChats(storedChats || []);
      setThemeState(storedTheme || 'light');
      setLanguageState(storedLang || 'uz');
      setCurrentUser(storedCurrent);
      setInitialized(true);

      // Apply theme
      if (storedTheme === 'dark') {
        document.documentElement.classList.add('dark');
        document.body.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
        document.body.classList.remove('dark');
      }
    };

    init();
  }, []);

  const setTheme = useCallback((t) => {
    setThemeState(t);
    storage.setTheme(t);
    if (t === 'dark') {
      document.documentElement.classList.add('dark');
      document.body.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
      document.body.classList.remove('dark');
    }
  }, []);

  const setLanguage = useCallback((lang) => {
    setLanguageState(lang);
    storage.setLanguage(lang);
  }, []);

  // Auth
  const login = useCallback((email, password) => {
    // Hardcoded super admin (always works)
    if (email === 'ezoza2010' && password === '201026') {
      const adminUser = {
        id: 'user-admin-1',
        email: 'ezoza2010',
        name: 'Super Admin',
        phone: '+998901234567',
        role: 'admin',
        avatar: null,
        status: 'active',
      };
      setCurrentUser(adminUser);
      storage.setCurrentUser(adminUser);
      return { success: true, user: adminUser };
    }

    const allUsers = storage.getUsers();
    const user = allUsers.find(u => u.email === email && u.password === password);
    if (user) {
      const { password: _, ...safeUser } = user;
      setCurrentUser(safeUser);
      storage.setCurrentUser(safeUser);
      return { success: true, user: safeUser };
    }
    return { success: false, error: 'Login yoki parol noto\'g\'ri' };
  }, []);

  const logout = useCallback(() => {
    setCurrentUser(null);
    storage.clearCurrentUser();
  }, []);

  const register = useCallback((userData) => {
    const allUsers = storage.getUsers();
    if (allUsers.find(u => u.email === userData.email)) {
      return { success: false, error: 'Bu email allaqachon ro\'yxatdan o\'tgan' };
    }
    const newUser = {
      id: `user-${Date.now()}`,
      ...userData,
      createdAt: new Date().toISOString(),
      status: 'active',
    };
    const updated = [...allUsers, newUser];
    storage.setUsers(updated);
    setUsers(updated);
    const { password: _, ...safeUser } = newUser;
    setCurrentUser(safeUser);
    storage.setCurrentUser(safeUser);
    return { success: true, user: safeUser };
  }, []);

  // Orders
  const createOrder = useCallback((orderData) => {
    const newOrder = {
      id: `order-${Date.now()}`,
      ...orderData,
      status: 'NEW',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    const updated = [...orders, newOrder];
    setOrders(updated);
    storage.setOrders(updated);
    return newOrder;
  }, [orders]);

  const updateOrderStatus = useCallback((orderId, status) => {
    const updated = orders.map(o =>
      o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o
    );
    setOrders(updated);
    storage.setOrders(updated);
  }, [orders]);

  // Favorites
  const toggleFavorite = useCallback((masterId) => {
    if (!currentUser) return;
    const key = `${currentUser.id}-${masterId}`;
    let updated;
    if (favorites.includes(key) || favorites.some(f => f === masterId || f.masterId === masterId)) {
      updated = favorites.filter(f => f !== key && f !== masterId && f.masterId !== masterId);
    } else {
      updated = [...favorites, key];
    }
    setFavorites(updated);
    storage.setFavorites(updated);
  }, [favorites, currentUser]);

  const isFavorite = useCallback((masterId) => {
    if (!currentUser) return false;
    const key = `${currentUser.id}-${masterId}`;
    return favorites.includes(key) || favorites.some(f => f === masterId || f.masterId === masterId);
  }, [favorites, currentUser]);

  // Admin helpers
  const updateMasters = useCallback((newMasters) => {
    setMasters(newMasters);
    storage.setMasters(newMasters);
  }, []);

  const updateCategories = useCallback((newCats) => {
    setCategories(newCats);
    storage.setCategories(newCats);
  }, []);

  const updateUsers = useCallback((newUsers) => {
    setUsers(newUsers);
    storage.setUsers(newUsers);
  }, []);

  const clearDemoData = useCallback(() => {
    storage.clearAll();
    window.location.reload();
  }, []);

  const value = {
    initialized,
    users,
    currentUser,
    masters,
    categories,
    orders,
    favorites,
    reviews,
    chats,
    notifications,
    regions,
    theme,
    language,
    settings,
    setTheme,
    setLanguage,
    login,
    logout,
    register,
    createOrder,
    updateOrderStatus,
    toggleFavorite,
    isFavorite,
    updateMasters,
    updateCategories,
    updateUsers,
    setOrders,
    setReviews,
    setNotifications,
    setChats,
    setSettings,
    clearDemoData,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}

export default AppContext;
