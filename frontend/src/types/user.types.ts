/**
 * user.types.ts - أنواع المستخدم والمصادقة
 * تعريف جميع الأنواع المتعلقة بالمستخدمين والأدوار والمصادقة
 */

import type { CLAIM_TYPES, CLAIM_STATUS } from "./claim.types";

/**
 * نوع المستخدم
 */
export type UserRole = "admin" | "manager" | "analyst" | "clerk" | "viewer";

/**
 * حالة المستخدم
 */
export type UserStatus = "active" | "inactive" | "suspended" | "pending";

/**
 * نوع المصادقة
 */
export type AuthProvider = "local" | "google" | "microsoft" | "saml";

/**
 * بيانات المستخدم
 */
export interface User {
  id: string;
  email: string;
  fullName: string;
  firstName: string;
  lastName: string;
  avatar?: string;
  phone?: string;
  role: UserRole;
  status: UserStatus;
  department?: string;
  organization: {
    id: string;
    name: string;
    logo?: string;
  };
  preferences: UserPreferences;
  permissions: string[];
  lastLoginAt?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * تفضيلات المستخدم
 */
export interface UserPreferences {
  language: "ar" | "en";
  theme: "light" | "dark" | "system";
  dateFormat: string;
  timeFormat: "12h" | "24h";
  notifications: {
    email: boolean;
    push: boolean;
    sms: boolean;
    desktop: boolean;
  };
  dashboard: {
    defaultView: string;
    widgets: string[];
    refreshInterval: number;
  };
}

/**
 * بيانات تسجيل الدخول
 */
export interface LoginCredentials {
  email: string;
  password: string;
  rememberMe?: boolean;
}

/**
 * نتيجة تسجيل الدخول
 */
export interface LoginResult {
  success: boolean;
  user: User;
  tokens: {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  };
  requiresMfa?: boolean;
  mfaToken?: string;
}

/**
 * بيانات التسجيل
 */
export interface RegisterData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
  organizationName: string;
  phone?: string;
  agreeToTerms: boolean;
}

/**
 * بيانات تغيير كلمة المرور
 */
export interface ChangePasswordData {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

/**
* حالة المصادقة
*/
export interface AuthState {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: User | null;
  error: string | null;
}

/**
 * نشاط المستخدم
 */
export interface UserActivity {
  id: string;
  userId: string;
  action: string;
  description: string;
  entityType: string;
  entityId?: string;
  metadata?: Record<string, unknown>;
  ipAddress?: string;
  userAgent?: string;
  createdAt: string;
}

/**
 * إعدادات الأمان
 */
export interface SecuritySettings {
  mfaEnabled: boolean;
  mfaMethod?: "app" | "sms" | "email";
  passwordLastChanged?: string;
  loginNotifications: boolean;
  trustedDevices: Array<{
    id: string;
    name: string;
    lastUsed: string;
    ipAddress: string;
  }>;
  recentLogins: Array<{
    id: string;
    timestamp: string;
    ipAddress: string;
    device: string;
    location?: string;
    success: boolean;
  }>;
}

/**
 * إحصائيات المستخدم
 */
export interface UserStats {
  totalClaimsProcessed: number;
  totalAppealsSubmitted: number;
  appealsSuccessRate: number;
  totalAmountRecovered: number;
  averageProcessingTime: number;
  currentWorkload: number;
  recentActivity: UserActivity[];
}

/**
 * إعدادات الإشعارات
 */
export interface NotificationSettings {
  claimStatusChanges: boolean;
  appealResponses: boolean;
  systemUpdates: boolean;
  weeklyReports: boolean;
  mentionNotifications: boolean;
  digestFrequency: "realtime" | "hourly" | "daily" | "weekly";
}

/**
* فريق العمل
*/
export interface TeamMember {
  id: string;
  user: User;
  role: UserRole;
  joinedAt: string;
  claimsCount: number;
  appealsCount: number;
  successRate: number;
}
