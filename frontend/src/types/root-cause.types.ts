/**
 * root-cause.types.ts - أنواع تحليل السبب الجذري
 * تعريف جميع الأنواع المتعلقة بتحليل Root Cause
 */

/**
 * نوع المشكلة المكتشفة
 */
export type IssueType =
  | "missing_document"
  | "coding_error"
  | "eligibility_issue"
  | "authorization_missing"
  | "duplicate_claim"
  | "timely_filing"
  | "bundled_service"
  | "upcoding"
  | "not_covered"
  | "documentation_insufficient"
  | "medical_necessity"
  | "invalid_diagnosis"
  | "procedure_mismatch"
  | "other";

/**
 * مستوى الخطورة
 */
export type SeverityLevel = "critical" | "high" | "medium" | "low" | "info";

/**
 * حالة الإجراء
 */
export type ActionStatus = "pending" | "in_progress" | "completed" | "skipped";

/**
 * مشكلة مكتشفة في تحليل Root Cause
 */
export interface RootCauseIssue {
  id: string;
  type: IssueType;
  severity: SeverityLevel;
  title: string;
  description: string;
  field?: string; // الحقل المتأثر
  expectedValue?: string; // القيمة المتوقعة
  actualValue?: string; // القيمة الفعلية
  suggestion: string; // الاقتراح للإصلاح
  confidence: number; // نسبة الثقة (0-1)
  relatedCodes?: string[]; // الأكواد المتعلقة
  relatedDocuments?: string[]; // المستندات المتعلقة
  resolved: boolean;
  resolvedAt?: string;
  resolvedBy?: string;
}

/**
 * مستند مفقود أو ناقص
 */
export interface MissingDocument {
  id: string;
  type: string;
  name: string;
  description: string;
  required: boolean; // هل إلزامي؟
  severity: SeverityLevel;
  reason?: string; // سبب عدم وجوده
  templateUrl?: string; // رابط نموذج المستند
  canGenerate: boolean; // هل يمكن إنشاؤه تلقائيًا؟
}

/**
 * كود طبي مستخرج
 */
export interface ExtractedCode {
  id: string;
  code: string;
  codeSystem: "ICD-10" | "CPT" | "HCPCS" | "DRG" | "LOINC" | "SNOMED";
  description: string;
  descriptionAr?: string;
  confidence: number; // نسبة الثقة في الاستخراج
  source: string; // مصدر الاستخراج (AI, OCR, manual)
  location?: string; // موقع الكود في المستند
  pageNumber?: number;
  validated: boolean; // هل تم التحقق منه؟
  suggestedCorrections?: Array<{
    code: string;
    reason: string;
    confidence: number;
  }>;
}

/**
* خط زمني للتحليل
*/
export interface AnalysisTimelineEvent {
  id: string;
  timestamp: string;
  event: string;
  description: string;
  type: "start" | "processing" | "finding" | "completion" | "error";
  metadata?: Record<string, unknown>;
}

/**
 * نتيجة تحليل السبب الجذري
 */
export interface RootCause {
  id: string;
  claimId: string;
  status: "pending" | "analyzing" | "completed" | "failed";
  summary: string; // ملخص AI للتحليل
  summaryAr?: string; // الملخص بالعربية
  issues: RootCauseIssue[];
  missingDocuments: MissingDocument[];
  extractedCodes: ExtractedCode[];
  timeline: AnalysisTimelineEvent[];
  confidence: number; // نسبة الثقة الكلية
  processingTime: number; // بالثواني
  analyzedAt: string;
  analyzedBy: string; // AI model or user
  modelVersion: string;
  canAppeal: boolean; // هل يمكن الاعتراض؟
  appealSuccessProbability?: number; // نسبة نجاح الاعتراض المتوقعة
}

/**
 * ملخص تحليل Root Cause
 */
export interface RootCauseSummary {
  claimId: string;
  status: "pending" | "analyzing" | "completed" | "failed";
  issueCount: number;
  criticalIssues: number;
  missingDocumentCount: number;
  extractedCodeCount: number;
  confidence: number;
  canAppeal: boolean;
  appealSuccessProbability?: number;
  analyzedAt?: string;
}

/**
 * إعدادات إعادة التحليل
 */
export interface ReanalyzeOptions {
  focus?: IssueType[]; // التركيز على أنواع معينة
  deepAnalysis?: boolean; // تحليل عميق
  includeSuggestions?: boolean; // تضمين اقتراحات
}
