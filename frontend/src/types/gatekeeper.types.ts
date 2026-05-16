/**
 * gatekeeper.types.ts - أنواع الفحص المسبق
 * تعريف جميع الأنواع المتعلقة بفحص المطالبات قبل الإرسال
 */

/**
 * نوع قاعدة الفحص
 */
export type RuleType =
  | "eligibility"
  | "authorization"
  | "coding_validity"
  | "documentation"
  | "medical_necessity"
  | "duplicate_check"
  | "timely_filing"
  | "coverage_limits"
  | "provider_validity"
  | "bundling"
  | "frequency";

/**
 * مستوى الخطورة
 */
export type CheckSeverity = "error" | "warning" | "info";

/**
 * حالة نتيجة الفحص
 */
export type CheckItemStatus = "pass" | "fail" | "warning" | "skipped";

/**
 * حالة الجاهزية العامة
 */
export type ReadinessLevel = "ready" | "needs_review" | "not_ready";

/**
 * بيانات الفحص المسبق المدخلة
 */
export interface PrecheckData {
  patientId: string;
  patientName?: string;
  providerId: string;
  payerId: string;
  serviceDate: string;
  claimType: string;
  diagnosisCodes: Array<{ code: string; type?: "primary" | "secondary" }>;
  procedureCodes: Array<{ code: string; quantity?: number; price?: number }>;
  estimatedAmount: number;
  documents?: string[];
  notes?: string;
}

/**
* نتيجة عنصر فحص فردي
*/
export interface CheckResultItem {
  id: string;
  ruleId: string;
  ruleType: RuleType;
  severity: CheckSeverity;
  status: CheckItemStatus;
  title: string;
  description: string;
  details?: string;
  field?: string; // الحقل المتأثر
  suggestedFix?: string; // الاقتراح للإصلاح
  autoFixable: boolean; // هل يمكن إصلاحه تلقائيًا؟
  fixed?: boolean; // هل تم إصلاحه؟
  confidence: number; // نسبة الثقة
  executionTime: number; // بالمللي ثانية
}

/**
 * إحصائيات الفحص
 */
export interface PrecheckStats {
  totalRules: number;
  passed: number;
  failed: number;
  warnings: number;
  skipped: number;
  errors: number;
  autoFixable: number;
  executionTime: number; // بالمللي ثانية
}

/**
 * نتيجة الفحص المسبق
 */
export interface PrecheckResult {
  id: string;
  status: ReadinessLevel;
  overallScore: number; // من 0 إلى 100
  summary: string;
  items: CheckResultItem[];
  stats: PrecheckStats;
  claimData: PrecheckData;
  readinessBreakdown: {
    eligibility: number;
    documentation: number;
    coding: number;
    compliance: number;
  };
  createdAt: string;
  completedAt?: string;
  processingTime: number; // بالمللي ثانية
  modelVersion: string;
}

/**
 * نتيجة فحص جماعي
 */
export interface BulkPrecheckResult {
  jobId: string;
  status: "pending" | "processing" | "completed" | "failed";
  totalClaims: number;
  processedClaims: number;
  results: Array<{
    index: number;
    claimData: PrecheckData;
    result?: PrecheckResult;
    error?: string;
  }>;
  summary: {
    ready: number;
    needsReview: number;
    notReady: number;
    averageScore: number;
  };
  startedAt: string;
  completedAt?: string;
}

/**
 * إحصائيات الفحص المسبق (لللوحة)
 */
export interface PrecheckDashboardStats {
  totalChecks: number;
  byStatus: Record<ReadinessLevel, number>;
  averageScore: number;
  averageProcessingTime: number;
  topErrors: Array<{ ruleType: RuleType; count: number }>;
  topWarnings: Array<{ ruleType: RuleType; count: number }>;
  scoreDistribution: Array<{ range: string; count: number }>;
  trend: Array<{
    date: string;
    total: number;
    ready: number;
    needsReview: number;
    notReady: number;
  }>;
}

/**
 * معايير استعلام إحصائيات الفحص
 */
export interface StatsQuery {
  dateFrom?: string;
  dateTo?: string;
  providerId?: string;
  payerId?: string;
  groupBy?: "day" | "week" | "month";
}

/**
 * نموذج الفحص المسبق (للواجهة)
 */
export interface PrecheckFormData {
  patientId: string;
  patientName: string;
  providerId: string;
  payerId: string;
  serviceDate: string;
  claimType: string;
  diagnosisCodes: string; // نص مفصول بفواصل
  procedureCodes: string; // نص مفصول بفواصل
  estimatedAmount: number;
  notes: string;
}
