/**
 * storage.service.ts - خدمة التخزين المحلي
 * إدارة localStorage مع التعامل مع الأخطاء والتسلسل
 */

import { STORAGE_KEYS } from "@utils/constants";

/**
 * خدمة التخزين المحلي
 */
export const storageService = {
  /**
   * حفظ قيمة
   * @param key المفتاح
   * @param value القيمة (سيتم تسلسلها إذا كانت كائن)
   */
  set: <T>(key: string, value: T): void => {
    try {
      const serialized = JSON.stringify(value);
      localStorage.setItem(key, serialized);
    } catch (error) {
      console.error(`Error saving to localStorage [${key}]:`, error);
    }
  },

  /**
   * استرجاع قيمة
   * @param key المفتاح
   * @returns القيمة المخزنة أو null
   */
  get: <T>(key: string): T | null => {
    try {
      const item = localStorage.getItem(key);
      if (!item) return null;
      return JSON.parse(item) as T;
    } catch {
      // إذا فشل التحليل، إرجاع النص كما هو
      return localStorage.getItem(key) as unknown as T;
    }
  },

  /**
   * حذف قيمة
   * @param key المفتاح
   */
  remove: (key: string): void => {
    try {
      localStorage.removeItem(key);
    } catch (error) {
      console.error(`Error removing from localStorage [${key}]:`, error);
    }
  },

  /**
   * التحقق من وجود مفتاح
   * @param key المفتاح
   * @returns true إذا كان موجودًا
   */
  has: (key: string): boolean => {
    return localStorage.getItem(key) !== null;
  },

  /**
   * مسح كل البيانات
   */
  clear: (): void => {
    try {
      localStorage.clear();
    } catch (error) {
      console.error("Error clearing localStorage:", error);
    }
  },

  /**
   * الحصول على التوكن
   * @returns توكن الوصول أو null
   */
  getToken: (): string | null => {
    return localStorage.getItem(STORAGE_KEYS.AUTH_TOKEN);
  },

  /**
   * حفظ التوكن
   * @param token التوكن
   */
  setToken: (token: string): void => {
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, token);
  },

  /**
   * حذف التوكن
   */
  removeToken: (): void => {
    localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
  },

  /**
   * الحصول على بيانات المستخدم المخزنة
   * @returns بيانات المستخدم أو null
   */
  getUser: <T>(): T | null => {
    return storageService.get<T>(STORAGE_KEYS.USER);
  },

  /**
   * حفظ بيانات المستخدم
   * @param user بيانات المستخدم
   */
  setUser: <T>(user: T): void => {
    storageService.set(STORAGE_KEYS.USER, user);
  },

  /**
   * حذف بيانات المستخدم
   */
  removeUser: (): void => {
    localStorage.removeItem(STORAGE_KEYS.USER);
  },

  /**
   * الحصول على الثيم المخزن
   * @returns اسم الثيم
   */
  getTheme: (): "light" | "dark" | "system" => {
    const theme = localStorage.getItem(STORAGE_KEYS.THEME);
    if (theme === "light" || theme === "dark" || theme === "system") {
      return theme;
    }
    return "light";
  },

  /**
   * حفظ الثيم
   * @param theme اسم الثيم
   */
  setTheme: (theme: "light" | "dark" | "system"): void => {
    localStorage.setItem(STORAGE_KEYS.THEME, theme);
  },

  /**
   * الحصول على الإعدادات
   * @returns الإعدادات
   */
  getSettings: <T>(): T | null => {
    return storageService.get<T>(STORAGE_KEYS.SETTINGS);
  },

  /**
   * حفظ الإعدادات
   * @param settings الإعدادات
   */
  setSettings: <T>(settings: T): void => {
    storageService.set(STORAGE_KEYS.SETTINGS, settings);
  },
};
