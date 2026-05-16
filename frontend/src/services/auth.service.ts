/**
 * auth.service.ts - خدمة المصادقة
 * تسجيل الدخول، التسجيل، إدارة الجلسات
 */

import apiClient from "./api.client";
import { STORAGE_KEYS } from "@utils/constants";
import type {
  LoginCredentials,
  LoginResult,
  RegisterData,
  ChangePasswordData,
  User,
} from "@types/user.types";
import type { ApiResponse } from "@types/api.types";

/**
 * خدمة المصادقة
 */
export const authService = {
  /**
   * تسجيل الدخول
   * @param credentials بيانات تسجيل الدخول
   * @returns نتيجة تسجيل الدخول مع التوكن
   */
  login: async (credentials: LoginCredentials): Promise<LoginResult> => {
    const response = await apiClient.post<ApiResponse<LoginResult>>(
      "/auth/login",
      credentials
    );
    const result = response.data;

    // حفظ التوكنات
    if (result.tokens) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, result.tokens.accessToken);
      localStorage.setItem(
        STORAGE_KEYS.REFRESH_TOKEN,
        result.tokens.refreshToken
      );
    }

    return result;
  },

  /**
   * تسجيل حساب جديد
   * @param data بيانات التسجيل
   * @returns نتيجة التسجيل
   */
  register: async (data: RegisterData): Promise<LoginResult> => {
    const response = await apiClient.post<ApiResponse<LoginResult>>(
      "/auth/register",
      data
    );
    const result = response.data;

    if (result.tokens) {
      localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, result.tokens.accessToken);
      localStorage.setItem(
        STORAGE_KEYS.REFRESH_TOKEN,
        result.tokens.refreshToken
      );
    }

    return result;
  },

  /**
   * تسجيل الخروج
   */
  logout: async (): Promise<void> => {
    try {
      await apiClient.post("/auth/logout");
    } catch {
      // تجاهل الأخطاء
    } finally {
      // حذف البيانات المحلية دائمًا
      localStorage.removeItem(STORAGE_KEYS.AUTH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.REFRESH_TOKEN);
      localStorage.removeItem(STORAGE_KEYS.USER);
    }
  },

  /**
   * الحصول على بيانات المستخدم الحالي
   * @returns بيانات المستخدم
   */
  getCurrentUser: async (): Promise<User> => {
    const response = await apiClient.get<ApiResponse<User>>("/auth/me");
    const user = response.data;

    // حفظ بيانات المستخدم محليًا
    localStorage.setItem(STORAGE_KEYS.USER, JSON.stringify(user));

    return user;
  },

  /**
   * تحديث بيانات المستخدم
   * @param data بيانات التحديث
   * @returns المستخدم المحدث
   */
  updateProfile: async (
    data: Partial<User>
  ): Promise<User> => {
    const response = await apiClient.put<ApiResponse<User>>(
      "/auth/profile",
      data
    );
    return response.data;
  },

  /**
   * تغيير كلمة المرور
   * @param data بيانات تغيير كلمة المرور
   */
  changePassword: async (data: ChangePasswordData): Promise<void> => {
    await apiClient.post("/auth/change-password", data);
  },

  /**
   * طلب إعادة تعيين كلمة المرور
   * @param email البريد الإلكتروني
   */
  forgotPassword: async (email: string): Promise<void> => {
    await apiClient.post("/auth/forgot-password", { email });
  },

  /**
   * إعادة تعيين كلمة المرور
   * @param token توكن إعادة التعيين
   * @param password كلمة المرور الجديدة
   */
  resetPassword: async (
    token: string,
    password: string
  ): Promise<void> => {
    await apiClient.post("/auth/reset-password", { token, password });
  },

  /**
   * التحقق من صلاحية الجلسة
   * @returns true إذا كانت الجلسة صالحة
   */
  validateSession: async (): Promise<boolean> => {
    try {
      await apiClient.get("/auth/validate");
      return true;
    } catch {
      return false;
    }
  },

  /**
   * تحديث التوكن
   * @returns توكن جديد
   */
  refreshToken: async (): Promise<string> => {
    const refreshToken = localStorage.getItem(STORAGE_KEYS.REFRESH_TOKEN);
    if (!refreshToken) throw new Error("No refresh token");

    const response = await apiClient.post<ApiResponse<{ accessToken: string }>>(
      "/auth/refresh",
      { refreshToken }
    );

    const { accessToken } = response.data;
    localStorage.setItem(STORAGE_KEYS.AUTH_TOKEN, accessToken);

    return accessToken;
  },

  /**
   * تفعيل المصادقة الثنائية
   * @param method طريقة التفعيل
   * @returns معلومات الإعداد
   */
  setupMfa: async (
    method: "app" | "sms"
  ): Promise<{ secret: string; qrCode: string }> => {
    const response = await apiClient.post<ApiResponse<{ secret: string; qrCode: string }>>(
      "/auth/mfa/setup",
      { method }
    );
    return response.data;
  },

  /**
   * التحقق من رمز المصادقة الثنائية
   * @param code الرمز
   * @returns نتيجة التحقق
   */
  verifyMfa: async (code: string): Promise<boolean> => {
    try {
      await apiClient.post("/auth/mfa/verify", { code });
      return true;
    } catch {
      return false;
    }
  },
};
