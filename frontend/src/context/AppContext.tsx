/**
 * AppContext.tsx - سياق التطبيق العام
 * إدارة الإشعارات والحالة العامة للتطبيق
 */

import React, { createContext, useContext, useState, useCallback, useRef } from "react";
import type { ReactNode } from "react";
import type { AppNotification } from "@types/api.types";

// ============================================
// الأنواع
// ============================================

interface Toast {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  message: string;
  duration?: number;
}

interface AppState {
  sidebarOpen: boolean;
  currentPage: string;
  toasts: Toast[];
  notifications: AppNotification[];
  isOnline: boolean;
}

interface AppContextType {
  state: AppState;
  toggleSidebar: () => void;
  setSidebarOpen: (open: boolean) => void;
  setCurrentPage: (page: string) => void;
  showToast: (toast: Omit<Toast, "id">) => void;
  hideToast: (id: string) => void;
  addNotification: (notification: AppNotification) => void;
  markNotificationRead: (id: string) => void;
  clearNotifications: () => void;
}

// ============================================
// القيم الافتراضية
// ============================================

const defaultState: AppState = {
  sidebarOpen: true,
  currentPage: "",
  toasts: [],
  notifications: [],
  isOnline: navigator.onLine,
};

// ============================================
// إنشاء السياق
// ============================================

const AppContext = createContext<AppContextType | undefined>(undefined);

/**
 * AppProvider — يوفر إدارة الحالة العامة للتطبيق
 */
export function AppProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AppState>(defaultState);
  const toastCounter = useRef(0);

  /**
   * تبديل الشريط الجانبي
   */
  const toggleSidebar = useCallback(() => {
    setState((prev) => ({ ...prev, sidebarOpen: !prev.sidebarOpen }));
  }, []);

  /**
   * تعيين حالة الشريط الجانبي
   */
  const setSidebarOpen = useCallback((open: boolean) => {
    setState((prev) => ({ ...prev, sidebarOpen: open }));
  }, []);

  /**
   * تعيين الصفحة الحالية
   */
  const setCurrentPage = useCallback((page: string) => {
    setState((prev) => ({ ...prev, currentPage: page }));
  }, []);

  /**
   * عرض إشعار منبثق
   */
  const showToast = useCallback((toast: Omit<Toast, "id">) => {
    const id = `toast-${++toastCounter.current}`;
    const duration = toast.duration || 5000;

    setState((prev) => ({
      ...prev,
      toasts: [...prev.toasts, { ...toast, id }],
    }));

    // إخفاء تلقائي
    setTimeout(() => {
      setState((prev) => ({
        ...prev,
        toasts: prev.toasts.filter((t) => t.id !== id),
      }));
    }, duration);
  }, []);

  /**
   * إخفاء إشعار منبثق
   */
  const hideToast = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      toasts: prev.toasts.filter((t) => t.id !== id),
    }));
  }, []);

  /**
   * إضافة إشعار
   */
  const addNotification = useCallback((notification: AppNotification) => {
    setState((prev) => ({
      ...prev,
      notifications: [notification, ...prev.notifications],
    }));
  }, []);

  /**
   * تعليم إشعار كمقروء
   */
  const markNotificationRead = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) =>
        n.id === id ? { ...n, read: true } : n
      ),
    }));
  }, []);

  /**
   * مسح الإشعارات
   */
  const clearNotifications = useCallback(() => {
    setState((prev) => ({ ...prev, notifications: [] }));
  }, []);

  return (
    <AppContext.Provider
      value={{
        state,
        toggleSidebar,
        setSidebarOpen,
        setCurrentPage,
        showToast,
        hideToast,
        addNotification,
        markNotificationRead,
        clearNotifications,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

/**
 * Hook مخصص لاستخدام سياق التطبيق
 */
export function useApp(): AppContextType {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error("useApp يجب استخدامه داخل AppProvider");
  }
  return context;
}
