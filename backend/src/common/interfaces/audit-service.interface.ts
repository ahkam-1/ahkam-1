/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف audit-service.interface.ts — واجهة تتبع العمليات
 * Audit Service Interface (Audit Trail)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * طبقة تتبع العمليات — تسجل كل تغيير على البيانات:
 *   • من قام بالعملية؟
 *   • ما هي العملية؟
 *   • متى تمت؟
 *   • ما البيانات قبل وبعد؟
 *
 * هذا مطلب قانوني سعودي (نظام حماية البيانات) وطبي (HIPAA-like).
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/**
 * أنواع العمليات المسجلة في Audit Trail
 */
export type AuditAction =
  | 'CREATE'        // إنشاء سجل جديد
  | 'READ'          // قراءة/عرض
  | 'UPDATE'        // تعديل
  | 'DELETE'        // حذف
  | 'UPLOAD'        // رفع ملف
  | 'DOWNLOAD'      // تحميل ملف
  | 'LOGIN'         // تسجيل دخول
  | 'LOGOUT'        // تسجيل خروج
  | 'EXPORT'        // تصدير بيانات
  | 'APPROVE'       // موافقة
  | 'REJECT'        // رفض
  | 'SUBMIT'        // تقديم
  | 'ANALYZE'       // تحليل AI
  | 'APPEAL'        // استئناف
  | 'PRECHECK';     // فحص مسبق

/**
 * نطاق العملية (الوحدة المعنية)
 */
export type AuditScope =
  | 'CLAIMS'        // المطالبات
  | 'APPEALS'       // الاستئنافات
  | 'ROOT_CAUSE'    // تحليل الأسباب
  | 'GATEKEEPER'    // التحقق
  | 'CLINICS'       // العيادات
  | 'INSURERS'      // شركات التأمين
  | 'AUTH'          // المصادقة
  | 'FILES'         // الملفات
  | 'SYSTEM';       // النظام

/**
 * مستوى الحساسية للعملية
 */
export type AuditSeverity = 'low' | 'medium' | 'high' | 'critical';

/**
 * سجل التدقيق الواحد (Audit Record)
 */
export interface IAuditRecord {
  /** المعرف الفريد */
  readonly id: string;

  /** نوع العملية */
  action: AuditAction;

  /** نطاق العملية */
  scope: AuditScope;

  /** المعرف المتأثر (مثلاً معرف المطالبة) */
  targetId: string;

  /** وصف العملية */
  description: string;

  /** معرف المستخدم المنفذ */
  performedBy: string;

  /** اسم المستخدم المنفذ */
  performedByName: string;

  /** معرف العيادة (إن وجد) */
  clinicId?: string;

  /** البيانات قبل العملية (JSON) — للتعديلات */
  beforeData?: Record<string, unknown>;

  /** البيانات بعد العملية (JSON) */
  afterData?: Record<string, unknown>;

  /** عنوان IP */
  ipAddress?: string;

  /** وكيل المستخدم (User Agent) */
  userAgent?: string;

  /** معرف الجلسة */
  sessionId?: string;

  /** مستوى الحساسية */
  severity: AuditSeverity;

  /** نجاح العملية */
  success: boolean;

  /** رسالة الخطأ (إن وجدت) */
  errorMessage?: string;

  /** تاريخ العملية */
  readonly performedAt: Date;
}

/**
 * خيارات تسجيل عملية تدقيق
 */
export interface AuditLogOptions {
  action: AuditAction;
  scope: AuditScope;
  targetId: string;
  description: string;
  clinicId?: string;
  beforeData?: Record<string, unknown>;
  afterData?: Record<string, unknown>;
  severity?: AuditSeverity;
  success?: boolean;
  errorMessage?: string;
}

/**
 * واجهة خدمة تتبع العمليات — Audit Service Interface
 * تُحقن في كل وحدة (Module) تحتاج لتسجيل العمليات
 */
export interface IAuditService {
  /**
   * تسجيل عملية جديدة في Audit Trail
   * @param options — خيارات العملية
   * @returns IAuditRecord — السجل المُنشأ
   */
  log(options: AuditLogOptions): Promise<IAuditRecord>;

  /**
   * استرجاع سجلات تدقيق لكيان معين
   * @param scope — نطاق العملية
   * @param targetId — معرف الكيان
   * @returns IAuditRecord[] — السجلات المرتبطة
   */
  getRecordsByTarget(scope: AuditScope, targetId: string): Promise<IAuditRecord[]>;

  /**
   * استرجاع سجلات تدقيق لمستخدم معين
   * @param userId — معرف المستخدم
   * @param limit — الحد الأقصى للنتائج
   */
  getRecordsByUser(userId: string, limit?: number): Promise<IAuditRecord[]>;

  /**
   * استرجاع سجلات تدقيق لعيادة معينة
   * @param clinicId — معرف العيادة
   * @param limit — الحد الأقصى للنتائج
   */
  getRecordsByClinic(clinicId: string, limit?: number): Promise<IAuditRecord[]>;

  /**
   * تصدير سجلات التدقيق (للتقارير القانونية)
   * @param startDate — تاريخ البداية
   * @param endDate — تاريخ النهاية
   * @param scope — النطاق (اختياري)
   */
  exportRecords(
    startDate: Date,
    endDate: Date,
    scope?: AuditScope,
  ): Promise<IAuditRecord[]>;
}

/**
 * رمز Token للحقن في NestJS DI
 */
export const AUDIT_SERVICE_TOKEN = Symbol('IAuditService');
