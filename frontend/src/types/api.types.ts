/**
 * api.types.ts - أنواع API العامة
 * الأنواع المشتركة المستخدمة عبر جميع الطلبات والاستجابات
 */

// حالات الكيانات العامة
export type EntityStatus =
  | "pending"
  | "active"
  | "inactive"
  | "archived"
  | "deleted";

// حالات المطالبات
export type ClaimStatus =
  | "pending"
  | "analyzed"
  | "appealed"
  | "resolved"
  | "rejected"
  | "submitted"
  | "draft";

// استجابة API نموذجية
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  meta?: ResponseMeta;
}

// استجابة API مع خطأ
export interface ApiError {
  success: false;
  error: {
    code: string;
    message: string;
    details?: Record<string, string[]>;
    stack?: string;
  };
  statusCode: number;
}

// معلومات الصفحات في الاستجابة
export interface ResponseMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

// معايير الاستعلام للتصفح
export interface QueryParams {
  page?: number;
  limit?: number;
  sort?: string;
  order?: "asc" | "desc";
  search?: string;
  filters?: Record<string, unknown>;
}

// إعدادات الطلب
export interface RequestConfig {
  headers?: Record<string, string>;
  params?: Record<string, unknown>;
  timeout?: number;
  signal?: AbortSignal;
  retries?: number;
}

// حالة التحميل
export type LoadingState = "idle" | "loading" | "success" | "error";

// نتيجة العملية
export interface OperationResult<T = unknown> {
  success: boolean;
  data?: T;
  error?: ApiError["error"];
  message?: string;
}

// خيارات الطلب
export type HttpMethod = "GET" | "POST" | "PUT" | "PATCH" | "DELETE";

// نوع التصنيف
export type SortDirection = "asc" | "desc";

// إعدادات التصنيف
export interface SortConfig {
  field: string;
  direction: SortDirection;
}

// تصنيف متعدد
export type MultiSort = SortConfig[];

// فلتر نطاق التاريخ
export interface DateRangeFilter {
  from?: string;
  to?: string;
}

// خيارات التصدير
export type ExportFormat = "csv" | "excel" | "pdf" | "json";

export interface ExportOptions {
  format: ExportFormat;
  columns?: string[];
  filters?: Record<string, unknown>;
  fileName?: string;
}

// إشعار عام
export interface AppNotification {
  id: string;
  type: "info" | "success" | "warning" | "error";
  title: string;
  message: string;
  timestamp: string;
  read: boolean;
  action?: {
    label: string;
    url: string;
  };
}

// إعدادات الجدول
export interface TableConfig {
  columns: Array<{
    key: string;
    label: string;
    sortable?: boolean;
    filterable?: boolean;
    width?: string;
    hidden?: boolean;
  }>;
  pageSize: number;
  sort?: SortConfig;
  filters?: Record<string, unknown>;
}
