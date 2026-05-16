/**
 * claim.types.ts - أنواع المطالبات
 * تعريف جميع الأنواع المتعلقة بالمطالبات المرفوضة
 */

import type { ClaimStatus } from "./api.types";

// أنواع المطالبات
export type ClaimType =
  | "inpatient"
  | "outpatient"
  | "pharmacy"
  | "dental"
  | "optical"
  | "maternity"
  | "emergency"
  | "laboratory"
  | "radiology";

// أولوية المطالبة
export type PriorityLevel = "low" | "medium" | "high" | "urgent";

// سبب الرفض
export type RejectionReason =
  | "missing_document"
  | "coding_error"
  | "eligibility"
  | "preauth_required"
  | "duplicate"
  | "timely_filing"
  | "bundled"
  | "upcoding"
  | "not_covered"
  | "other";

// نوع المستند
export type DocumentType =
  | "medical_report"
  | "invoice"
  | "lab_result"
  | "radiology_report"
  | "prescription"
  | "discharge_summary"
  | "referral"
  | "approval"
  | "id_copy"
  | "insurance_card";

// حالة المستند
export type DocumentStatus = "present" | "missing" | "invalid" | "pending";

/**
 * مرفق المستند
 */
export interface ClaimDocument {
  id: string;
  type: DocumentType;
  name: string;
  status: DocumentStatus;
  url?: string;
  uploadedAt?: string;
  size?: number;
  mimeType?: string;
}

/**
 * كود التشخيص (ICD-10)
 */
export interface DiagnosisCode {
  code: string;
  description: string;
  descriptionAr?: string;
  type: "primary" | "secondary";
}

/**
 * كود الإجراء (CPT/HCPCS)
 */
export interface ProcedureCode {
  code: string;
  description: string;
  descriptionAr?: string;
  quantity: number;
  unitPrice: number;
  totalPrice: number;
}

/**
 * بيانات المريض
 */
export interface PatientInfo {
  id: string;
  name: string;
  idNumber: string;
  idType: "national" | "iqama" | "passport" | "visitor";
  dateOfBirth: string;
  gender: "male" | "female";
  insuranceNumber: string;
  insuranceExpiry: string;
}

/**
 * بيانات مقدم الخدمة
 */
export interface ProviderInfo {
  id: string;
  name: string;
  nameAr: string;
  licenseNumber: string;
  type: "hospital" | "clinic" | "pharmacy" | "laboratory" | "radiology";
  address?: string;
  phone?: string;
}

/**
 * شركة التأمين
 */
export interface InsurancePayer {
  id: string;
  name: string;
  nameAr: string;
  code: string;
  logo?: string;
}

/**
 * نموذج المطالبة الأساسي
 */
export interface Claim {
  id: string;
  claimNumber: string;
  externalId?: string;
  status: ClaimStatus;
  priority: PriorityLevel;
  type: ClaimType;
  patient: PatientInfo;
  provider: ProviderInfo;
  payer: InsurancePayer;
  diagnosisCodes: DiagnosisCode[];
  procedureCodes: ProcedureCode[];
  documents: ClaimDocument[];
  totalAmount: number;
  paidAmount: number;
  rejectedAmount: number;
  rejectionReason?: RejectionReason;
  rejectionDetails?: string;
  serviceDate: string;
  submissionDate: string;
  rejectionDate?: string;
  appealDeadline?: string;
  assignedTo?: string;
  tags: string[];
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

/**
 * نموذج المطالبة المختصرة (للقوائم)
 */
export interface ClaimSummary {
  id: string;
  claimNumber: string;
  patientName: string;
  patientId: string;
  providerName: string;
  payerName: string;
  status: ClaimStatus;
  priority: PriorityLevel;
  type: ClaimType;
  totalAmount: number;
  rejectedAmount: number;
  rejectionReason?: RejectionReason;
  serviceDate: string;
  rejectionDate?: string;
  appealDeadline?: string;
  hasAppeal: boolean;
  documentCount: number;
  createdAt: string;
}

/**
 * معايير البحث والتصفية
 */
export interface ClaimFilters {
  status?: ClaimStatus[];
  type?: ClaimType[];
  priority?: PriorityLevel[];
  payerId?: string;
  providerId?: string;
  patientId?: string;
  rejectionReason?: RejectionReason[];
  dateFrom?: string;
  dateTo?: string;
  search?: string;
  hasAppeal?: boolean;
  sortBy?: string;
  sortOrder?: "asc" | "desc";
}

/**
* نتيجة التصفح
*/
export interface PaginatedClaims {
  data: ClaimSummary[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

/**
 * بيانات رفع المطالبات
 */
export interface UploadData {
  payerId: string;
  claimType: ClaimType;
  notes?: string;
  priority?: PriorityLevel;
  tags?: string[];
  assignTo?: string;
}

/**
 * نتيجة رفع الملفات
 */
export interface UploadResult {
  success: boolean;
  jobId: string;
  message: string;
  totalFiles: number;
  processedFiles: number;
  failedFiles: number;
  claims: Array<{
    id: string;
    claimNumber: string;
    status: ClaimStatus;
  }>;
  errors?: Array<{
    file: string;
    error: string;
  }>;
}

/**
 * معلومات رفع الملف
 */
export interface FileUploadInfo {
  id: string;
  name: string;
  size: number;
  type: string;
  progress: number;
  status: "pending" | "uploading" | "processing" | "completed" | "failed";
  error?: string;
}

/**
 * إحصائيات المطالبات
 */
export interface ClaimStats {
  total: number;
  byStatus: Record<ClaimStatus, number>;
  byType: Record<ClaimType, number>;
  byPayer: Array<{ payerId: string; payerName: string; count: number }>;
  byRejectionReason: Array<{ reason: RejectionReason; count: number }>;
  totalAmount: number;
  totalRejectedAmount: number;
  averageResolutionTime: number; // بالدقائق
  trend: Array<{ date: string; count: number; amount: number }>;
}
