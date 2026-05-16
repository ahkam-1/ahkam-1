/**
 * AuthContext.tsx - سياق المصادقة
 * إدارة حالة تسجيل الدخول وبيانات المستخدم عبر التطبيق
 */

import React, { createContext, useContext, useState, useCallback } from "react";
import type { ReactNode } from "react";
import type { User, LoginCredentials, AuthState } from "@types/user.types";
import { authService } from "@services/auth.service";

// ============================================
// أنواع السياق
// ============================================

interface AuthContextType {
  state: AuthState;
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
  updateUser: (user: Partial<User>) => Promise<void>;
  hasPermission: (permission: string) => boolean;
}

// ============================================
// القيمة الافتراضية
// ============================================

const defaultState: AuthState = {
  isAuthenticated: false,
  isLoading: true,
  user: null,
  error: null,
};

// ============================================
// إنشاء السياق
// ============================================

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// ============================================
// Provider
// ============================================

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>(defaultState);

  /**
   * تسجيل الدخول
   */
  const login = useCallback(async (credentials: LoginCredentials) => {
    setState((prev) => ({ ...prev, isLoading: true, error: null }));
    try {
      const result = await authService.login(credentials);
      setState({
        isAuthenticated: true,
        isLoading: false,
        user: result.user,
        error: null,
      });
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "فشل تسجيل الدخول";
      setState({
        isAuthenticated: false,
        isLoading: false,
        user: null,
        error: message,
      });
      throw error;
    }
  }, []);

  /**
   * تسجيل الخروج
   */
  const logout = useCallback(async () => {
    setState((prev) => ({ ...prev, isLoading: true }));
    try {
      await authService.logout();
    } catch {
      // تجاهل الأخطاء
    } finally {
      setState({
        isAuthenticated: false,
        isLoading: false,
        user: null,
        error: null,
      });
    }
  }, []);

  /**
   * تحديث بيانات المستخدم
   */
  const refreshUser = useCallback(async () => {
    try {
      const user = await authService.getCurrentUser();
      setState((prev) => ({
        ...prev,
        isAuthenticated: true,
        user,
        isLoading: false,
      }));
    } catch {
      setState({
        isAuthenticated: false,
        isLoading: false,
        user: null,
        error: null,
      });
    }
  }, []);

  /**
   * تحديث بيانات المستخدم محليًا وعلى السيرفر
   */
  const updateUser = useCallback(async (userData: Partial<User>) => {
    const updated = await authService.updateProfile(userData);
    setState((prev) => ({
      ...prev,
      user: updated,
    }));
  }, []);

  /**
   * التحقق من صلاحية المستخدم
   */
  const hasPermission = useCallback(
    (permission: string): boolean => {
      if (!state.user) return false;
      if (state.user.role === "admin") return true;
      return state.user.permissions.includes(permission);
    },
    [state.user]
  );

  return (
    <AuthContext.Provider
      value={{ state, login, logout, refreshUser, updateUser, hasPermission }}
    >
      {children}
    </AuthContext.Provider>
  );
}

// ============================================
// Hook مخصص
// ============================================

export function useAuthContext(): AuthContextType {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuthContext يجب استخدامه داخل AuthProvider");
  }
  return context;
}
