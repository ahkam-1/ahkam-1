/**
 * واجهات الردود الموحدة للـ API
 * Unified API Response Interfaces
 * 
 * تحتوي على جميع أنواع الردود المستخدمة عبر المتحكمات (Controllers)
 * بما في ذلك الردود المُصفحة، وردود المطالبات، وردود الفحص المسبق، وغيرها
 */

/**
 * الواجهة الأساسية لكل ردود الـ API
 * Base API response wrapper - يغلف جميع الردود بهيكل موحد
 */
export interface ApiResponse<T> {
  /** نجاح العملية */
  success: boolean;
  /** البيانات المُرجعة */
  data: T;
  /** رسالة توضيحية (اختيارية) */
  message?: string;
  /** الطابع الزمني للرد */
  timestamp: string;
  /** معرف الطلب الفريد (Request ID) */
  requestId: string;
}

/**
 * رد مُصفح - يستخدم في قوائم البيانات الكبيرة
 * Paginated response for list endpoints
 */
export interface PaginatedResponse<T> {
  /** قائمة البيانات */
  data: T[];
  /** معلومات التصفح (Pagination metadata) */
  pagination: {
    /** الصفحة الحالية */
    page: number;
    /** عدد العناصر في الصفحة */
    limit: number;
    /** العدد الإجمالي للعناصر */
    total: number;
    /** العدد الإجمالي للصفحات */
    totalPages: number;
    /** هل يوجد صفحة تالية */
    hasNext: boolean;
    /** هل يوجد صفحة سابقة */
    hasPrev: boolean;
  };
}

/**
 * رد نتيجة رفع الملفات
 * Upload batch result response
 */
export interface UploadResultResponse {
  /** معرف الدفعة (Batch ID) */
  batchId: string;
  /** عدد الملفات الكلي */
  totalFiles: number;
  /** عدد الملفات المُعالجة بنجاح */
  processed: number;
  /** عدد الملفات الفاشلة */
  failed: number;
  /** حالة المعالجة */
  status: string;
  /** الوقت المتوقع لإكمال المعالجة (اختياري) */
  estimatedCompletionTime?: string;
}

/**
 * ملخص مطالبة مرفوضة
 * Rejected claim summary - يستخدم في قوائم المطالبات
 */
export interface RejectedClaimSummary {
  /** معرف المطالبة */
  id: string;
  /** رقم المطالبة */
  claimNumber: string;
  /** عمر المريض */
  patientAge: number;
  /** جنس المريض */
  patientGender: string;
  /** المبلغ الإجمالي */
  totalAmount: number;
  /** الحالة الحالية (pending, analyzed, appealed, resolved) */
  status: string;
  /** اسم شركة التأمين */
  insurerName: string;
  /** تاريخ التقديم */
  submissionDate: string;
  /** سبب الرفض (اختياري) */
  rejectionReason?: string;
  /** هل تم تحليل سبب الرفض */
  hasRootCause: boolean;
  /** هل يوجد اعتراض */
  hasAppeal: boolean;
  /** تاريخ الإنشاء */
  createdAt: string;
}

/**
 * معلومات الملف المرفق بالمطالبة
 * Claim file attachment info
 */
export interface ClaimFileInfo {
  /** معرف الملف */
  id: string;
  /** اسم الملف */
  fileName: string;
  /** نوع الملف (claim_document, supporting_doc, appeal_doc) */
  fileType: string;
  /** حالة OCR (pending, processing, completed, failed) */
  ocrStatus: string;
  /** عدد الصفحات (اختياري) */
  pageCount?: number;
  /** تاريخ الرفع */
  uploadedAt: string;
}

/**
 * معلومات تحليل سبب الرفض (Root Cause)
 * Root cause analysis summary
 */
export interface RootCauseInfo {
  /** فئة سبب الرفض */
  category: string;
  /** تفاصيل سبب الرفض */
  detail: string;
  /** درجة الثقة في التحليل (0-1) */
  confidenceScore: number;
  /** عدد المستندات الناقصة */
  missingDocumentsCount: number;
}

/**
 * معلومات الاعتراض (Appeal)
 * Appeal information summary
 */
export interface AppealInfo {
  /** حالة الاعتراض (draft, submitted, accepted, rejected) */
  status: string;
  /** تاريخ توليد الاعتراض (اختياري) */
  generatedAt?: string;
  /** تاريخ تقديم الاعتراض (اختياري) */
  submittedAt?: string;
}

/**
 * رد تفاصيل المطالبة المرفوضة الكاملة
 * Full rejected claim detail response
 */
export interface RejectedClaimDetailResponse {
  /** معرف المطالبة */
  id: string;
  /** رقم المطالبة */
  claimNumber: string;
  /** عمر المريض */
  patientAge: number;
  /** جنس المريض */
  patientGender: string;
  /** المبلغ الإجمالي */
  totalAmount: number;
  /** الحالة الحالية */
  status: string;
  /** معلومات شركة التأمين */
  insurer: { id: string; name: string };
  /** اسم الطبيب (اختياري) */
  doctorName?: string;
  /** تخصص الطبيب (اختياري) */
  doctorSpecialty?: string;
  /** أكواد CDT */
  cdtCodes: string[];
  /** أكواد ICD */
  icdCodes: string[];
  /** تاريخ التقديم */
  submissionDate: string;
  /** تاريخ الخدمة */
  serviceDate: string;
  /** سبب الرفض (اختياري) */
  rejectionReason?: string;
  /** كود الرفض (اختياري) */
  rejectionCode?: string;
  /** الملفات المرفقة */
  files: ClaimFileInfo[];
  /** تحليل سبب الرفض (اختياري) */
  rootCause?: RootCauseInfo;
  /** معلومات الاعتراض (اختياري) */
  appeal?: AppealInfo;
  /** تاريخ الإنشاء */
  createdAt: string;
  /** تاريخ آخر تحديث */
  updatedAt: string;
}

/**
 * رد تحليل سبب الرفض (Root Cause Analysis)
 * Root cause analysis detailed response
 */
export interface RootCauseResponse {
  /** معرف المطالبة */
  claimId: string;
  /** فئة سبب الرفض الأساسية */
  rootCauseCategory: string;
  /** تفاصيل سبب الرفض */
  rootCauseDetail: string;
  /** الأكواد المستخرجة من المطالبة */
  extractedCodes: { code: string; type: string; confidence: number }[];
  /** المستندات الناقصة */
  missingDocuments: { docType: string; description: string; isMandatory: boolean }[];
  /** درجة الثقة في التحليل */
  confidenceScore: number;
  /** الإصلاحات المقترحة */
  suggestedFixes: string[];
  /** تحليل الذكاء الاصطناعي النصي */
  aiAnalysis: string;
  /** تاريخ التحليل */
  analyzedAt: string;
}

/**
 * رد خطاب الاعتراض (Appeal Letter)
 * Appeal letter response
 */
export interface AppealResponse {
  /** معرف الاعتراض */
  appealId: string;
  /** معرف المطالبة */
  claimId: string;
  /** نص خطاب الاعتراض */
  letterText: string;
  /** القالب المستخدم */
  templateUsed: string;
  /** حالة الاعتراض */
  status: string;
  /** المستندات المقترحة */
  suggestedDocuments: { docType: string; description: string; isMandatory: boolean }[];
  /** تاريخ التوليد */
  generatedAt: string;
  /** المستخدم الذي ولد الاعتراض */
  generatedBy: string;
}

/**
 * رد نتيجة تقديم الاعتراض
 * Appeal submission result
 */
export interface SubmissionResultResponse {
  /** معرف الاعتراض */
  appealId: string;
  /** تاريخ التقديم */
  submittedAt: string;
  /** المرجع من شركة التأمين */
  insurerReference: string;
  /** الوقت المتوقع للرد (بالأيام) */
  estimatedResponseDays: number;
  /** الحالة بعد التقديم */
  status: string;
}

/**
 * رد الفحص المسبق للمطالبة (Precheck)
 * Precheck result for single claim
 */
export interface PrecheckResponse {
  /** معرف عملية الفحص */
  checkId: string;
  /** الحالة العامة */
  overallStatus: 'ready' | 'not_ready' | 'needs_review';
  /** هل المطالبة قابلة للتقديم */
  isSubmittable: boolean;
  /** الأخطاء المكتشفة */
  errors: {
    code: string;
    field: string;
    message: string;
    severity: string;
    fixSuggestion: string;
  }[];
  /** التحذيرات */
  warnings: {
    code: string;
    field: string;
    message: string;
    suggestion: string;
  }[];
  /** الاقتراحات */
  suggestions: {
    field: string;
    currentValue: string;
    suggestedValue: string;
    reason: string;
  }[];
  /** التوصية النهائية */
  recommendation: {
    canSubmit: boolean;
    summary: string;
    requiredActions: string[];
    estimatedApprovalChance: number;
  };
  /** تاريخ الفحص */
  checkedAt: string;
}

/**
 * رد الفحص المسبق لمجموعة مطالبات
 * Bulk precheck response
 */
export interface BulkPrecheckResponse {
  /** معرف عملية الفحص الجماعي */
  checkId: string;
  /** عدد المطالبات */
  totalClaims: number;
  /** نتائج الفحص لكل مطالبة */
  results: PrecheckResponse[];
  /** ملخص النتائج */
  summary: {
    /** عدد الجاهزة */
    ready: number;
    /** عدد غير الجاهزة */
    notReady: number;
    /** عدد التي تحتاج مراجعة */
    needsReview: number;
  };
}

/**
 * رد إحصائيات الفحص المسبق
 * Precheck statistics response
 */
export interface PrecheckStatsResponse {
  /** إجمالي عمليات الفحص */
  totalChecks: number;
  /** عدد الناجح */
  passedChecks: number;
  /** عدد الراسب */
  failedChecks: number;
  /** عدد التحذيرات */
  warningChecks: number;
  /** متوسط فرصة القبول */
  averageApprovalChance: number;
  /** أكثر الأخطاء شيوعًا */
  topErrors: { errorCode: string; count: number }[];
  /** الفترة الزمنية */
  period: { from: string; to: string };
}

/**
 * رد نتيجة رفع ملف واحد
 * Single file upload response
 */
export interface UploadedFileResponse {
  /** معرف الملف */
  fileId: string;
  /** اسم الملف */
  fileName: string;
  /** نوع الملف */
  fileType: string;
  /** حجم الملف (bytes) */
  fileSize: number;
  /** مسار التخزين */
  storagePath: string;
  /** تاريخ الرفع */
  uploadedAt: string;
}

/**
 * رد رفع مجموعة ملفات
 * Batch file upload response
 */
export interface BatchUploadResponse {
  /** الملفات المرفوعة */
  files: UploadedFileResponse[];
  /** عدد الملفات المرفوعة بنجاح */
  totalUploaded: number;
  /** عدد الملفات الفاشلة */
  totalFailed: number;
}

/**
 * رد معلومات الملف
 * File information response
 */
export interface FileInfoResponse {
  /** معرف الملف */
  id: string;
  /** اسم الملف */
  fileName: string;
  /** نوع الملف */
  fileType: string;
  /** نوع MIME */
  mimeType: string;
  /** حجم الملف */
  fileSize: number;
  /** حالة OCR */
  ocrStatus: string;
  /** عدد الصفحات (اختياري) */
  pageCount?: number;
  /** المستخدم الذي رفع الملف */
  uploadedBy: string;
  /** تاريخ الرفع */
  uploadedAt: string;
  /** رابط التحميل المؤقت (Signed URL) */
  downloadUrl: string;
}

/**
 * مستخدم النظام
 * System user (JWT payload)
 */
export interface User {
  /** معرف المستخدم (UUID) */
  id: string;
  /** البريد الإلكتروني */
  email: string;
  /** الاسم الكامل */
  fullName: string;
  /** معرف العيادة */
  clinicId: string;
  /** دور المستخدم */
  role: string;
}
