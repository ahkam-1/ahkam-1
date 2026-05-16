/**
 * constants.ts - الثوابت العامة للتطبيق
 * جميع القيم الثابتة المستخدمة عبر التطبيق
 */

// إصدار التطبيق
export const APP_VERSION = "1.0.0";

// ─── Brand Identity ──────────────────────────────────
export const APP_NAME = "AHKAM — أحكم";
export const TAGLINE = "نظام الامتثال الذكي للمطالبات الطبية";
export const FULL_TAGLINE = "أحكم — نظام الامتثال الذكي للمطالبات الطبية";

// ─── Brand Colors ────────────────────────────────────
export const PRIMARY_COLOR = "#0F2B46";   // Navy Blue — سيادي
export const ACCENT_COLOR = "#10B981";    // Emerald Green — امتثال
export const BACKGROUND_COLOR = "#FFFFFF"; // White — نقاء

// ─── Environment ─────────────────────────────────────
export const IS_DEV = import.meta.env.DEV;
export const IS_PROD = import.meta.env.PROD;

// عنوان API
export const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "https://api.ahkam.sa/v1";

// إعدادات الطلب
export const API_TIMEOUT = 30000; // 30 ثانية

// إعدادات التخزين
export const STORAGE_KEYS = {
  AUTH_TOKEN: "ahkam_auth_token",
  REFRESH_TOKEN: "ahkam_refresh_token",
  USER: "ahkam_user",
  THEME: "ahkam_theme",
  SETTINGS: "ahkam_settings",
  ONBOARDING: "ahkam_onboarding_seen",
} as const;

// أنواع المطالبات
export const CLAIM_TYPES = [
  { value: "inpatient", label: "رعاية داخلية" },
  { value: "outpatient", label: "رعاية خارجية" },
  { value: "pharmacy", label: "صيدلية" },
  { value: "dental", label: "أسنان" },
  { value: "optical", label: "بصريات" },
  { value: "maternity", label: "ولادة" },
  { value: "emergency", label: "طوارئ" },
  { value: "laboratory", label: "مختبر" },
  { value: "radiology", label: "أشعة" },
] as const;

// حالات المطالبات
export const CLAIM_STATUS = {
  PENDING: { value: "pending", label: "قيد الانتظار", color: "status-pending" },
  ANALYZED: { value: "analyzed", label: "تم التحليل", color: "status-analyzed" },
  APPEALED: { value: "appealed", label: "تم الاعتراض", color: "status-appealed" },
  RESOLVED: { value: "resolved", label: "تم الحل", color: "status-resolved" },
  REJECTED: { value: "rejected", label: "مرفوضة", color: "status-rejected" },
  SUBMITTED: { value: "submitted", label: "تم التقديم", color: "status-submitted" },
  DRAFT: { value: "draft", label: "مسودة", color: "status-draft" },
} as const;

// أنواع رفض المطالبات
export const REJECTION_REASONS = [
  { value: "missing_document", label: "مستند ناقص" },
  { value: "coding_error", label: "خطأ في الترميز" },
  { value: "eligibility", label: "عدم الأهلية" },
  { value: "preauth_required", label: "التأمين المسبق مطلوب" },
  { value: "duplicate", label: "مطالبة مكررة" },
  { value: "timely_filing", label: "تجاوز فترة التقديم" },
  { value: "bundled", label: "خدمة مجمعة" },
  { value: "upcoding", label: "ترقية الكود" },
  { value: "not_covered", label: "غير مغطى" },
  { value: "other", label: "أخرى" },
] as const;

// أنواع المستندات
export const DOCUMENT_TYPES = [
  { value: "medical_report", label: "تقرير طبي" },
  { value: "invoice", label: "فاتورة" },
  { value: "lab_result", label: "نتيجة مختبر" },
  { value: "radiology_report", label: "تقرير أشعة" },
  { value: "prescription", label: "وصفة طبية" },
  { value: "discharge_summary", label: "ملخص خروج" },
  { value: "referral", label: "إحالة" },
  { value: "approval", label: "موافقة" },
  { value: "id_copy", label: "صورة الهوية" },
  { value: "insurance_card", label: "بطاقة التأمين" },
] as const;

// أنواع قوالب الاعتراض
export const APPEAL_TEMPLATES = [
  { value: "standard", label: "خطاب قياسي" },
  { value: "detailed", label: "خطاب مفصل" },
  { value: "urgent", label: "خطاب عاجل" },
  { value: "second_level", label: "اعتراض من الدرجة الثانية" },
  { value: "external_review", label: "مراجعة خارجية" },
] as const;

// أولوية المطالبات
export const PRIORITY_LEVELS = [
  { value: "low", label: "منخفضة", color: "#10b981" },
  { value: "medium", label: "متوسطة", color: "#f59e0b" },
  { value: "high", label: "عالية", color: "#ef4444" },
  { value: "urgent", label: "عاجلة", color: "#7c3aed" },
] as const;

// أنواع المستخدمين
export const USER_ROLES = {
  ADMIN: "admin",
  MANAGER: "manager",
  ANALYST: "analyst",
  CLERK: "clerk",
  VIEWER: "viewer",
} as const;

// صلاحيات كل دور
export const ROLE_PERMISSIONS = {
  [USER_ROLES.ADMIN]: ["*"],
  [USER_ROLES.MANAGER]: [
    "claims.read",
    "claims.write",
    "appeals.read",
    "appeals.write",
    "precheck.read",
    "precheck.write",
    "reports.read",
    "settings.read",
  ],
  [USER_ROLES.ANALYST]: [
    "claims.read",
    "claims.write",
    "appeals.read",
    "appeals.write",
    "precheck.read",
    "precheck.write",
  ],
  [USER_ROLES.CLERK]: [
    "claims.read",
    "claims.write",
    "precheck.read",
    "precheck.write",
  ],
  [USER_ROLES.VIEWER]: ["claims.read", "appeals.read", "precheck.read"],
} as const;

// حدود الصفحات
export const PAGINATION = {
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 20,
  LIMIT_OPTIONS: [10, 20, 50, 100],
} as const;

// حدود رفع الملفات
export const FILE_LIMITS = {
  MAX_SIZE: 50 * 1024 * 1024, // 50 ميجابايت
  MAX_FILES: 20,
  ALLOWED_TYPES: [
    "application/pdf",
    "image/jpeg",
    "image/png",
    "image/tiff",
    "application/dicom",
    "application/zip",
  ],
  ALLOWED_EXTENSIONS: [".pdf", ".jpg", ".jpeg", ".png", ".tiff", ".dcm", ".zip"],
} as const;

// مفاتيح اختصارات لوحة المفاتيح
export const KEYBOARD_SHORTCUTS = {
  NEW_CLAIM: "n",
  SEARCH: "k",
  REFRESH: "r",
  SETTINGS: ",",
  LOGOUT: "q",
} as const;
