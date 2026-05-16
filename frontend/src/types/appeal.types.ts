/**
 * appeal.types.ts - أنواع الاعتراض
 * تعريف جميع الأنواع المتعلقة بخطابات الاعتراض
 */

import type { ClaimStatus } from "./api.types";

/**
 * نوع قالب الاعتراض
 */
export type AppealTemplate =
  | "standard"
  | "detailed"
  | "urgent"
  | "second_level"
  | "external_review";

/**
 * حالة الاعتراض
 */
export type AppealStatus =
  | "draft"
  | "generated"
  | "reviewing"
  | "submitted"
  | "pending_response"
  | "approved"
  | "denied"
  | "escalated";

/**
 * نوع مستند مرفق بالاعتراض
 */
export type AppealAttachmentType =
  | "medical_report"
  | "invoice"
  | "lab_result"
  | "radiology_report"
  | "prescription"
  | "discharge_summary"
  | "referral"
  | "peer_review"
  | "clinical_guidelines"
  | "policy_document"
  | "other";

/**
 * مستند مرفق بالاعتراض
 */
export interface AppealAttachment {
  id: string;
  type: AppealAttachmentType;
  name: string;
  description?: string;
  url: string;
  size: number;
  uploadedAt: string;
  uploadedBy: string;
}

/**
 * إجراء على الاعتراض
 */
export interface AppealAction {
  id: string;
  type: "create" | "edit" | "submit" | "approve" | "deny" | "escalate" | "comment";
  description: string;
  performedBy: string;
  performedAt: string;
  metadata?: Record<string, unknown>;
}

/**
 * تخصيصات خطاب الاعتراض
 */
export interface AppealCustomizations {
  introduction?: string; // مقدمة مخصصة
  justification: string; // التبرير الرئيسي
  additionalArguments?: string[]; // حجج إضافية
  conclusion?: string; // خاتمة مخصصة
  tone?: "formal" | "assertive" | "urgent"; // نبرة الخطاب
  language?: "ar" | "en" | "both"; // لغة الخطاب
}

/**
 * نموذج خطاب الاعتراض
 */
export interface Appeal {
  id: string;
  claimId: string;
  status: AppealStatus;
  template: AppealTemplate;
  customizations: AppealCustomizations;
  content: {
    subject: string;
    body: string;
    references: string[]; // المراجع المستخدمة
  };
  contentAr?: {
    subject: string;
    body: string;
  };
  attachments: AppealAttachment[];
  suggestedAttachments: Array<{
    type: AppealAttachmentType;
    name: string;
    reason: string;
    required: boolean;
  }>;
  actions: AppealAction[];
  submissionMethod?: "email" | "portal" | "fax" | "mail";
  submissionDate?: string;
  responseDueDate?: string;
  responseDate?: string;
  responseNotes?: string;
  generatedAt: string;
  updatedAt: string;
  generatedBy: string;
  version: number;
}

/**
 * بيانات إنشاء الاعتراض
 */
export interface AppealData {
  template: AppealTemplate;
  customizations: AppealCustomizations;
  attachments?: string[]; // معرفات المرفقات
}

/**
 * بيانات تحديث الاعتراض
 */
export interface AppealUpdate {
  customizations?: Partial<AppealCustomizations>;
  content?: Partial<Appeal["content"]>;
  status?: AppealStatus;
  attachments?: string[];
}

/**
 * نتيجة تقديم الاعتراض
 */
export interface SubmissionResult {
  success: boolean;
  appealId: string;
  submittedAt: string;
  submissionMethod: string;
  trackingNumber?: string;
  responseDueDate?: string;
  message: string;
}

/**
 * معاينة الاعتراض
 */
export interface AppealPreview {
  claimId: string;
  template: AppealTemplate;
  preview: string;
  estimatedLength: number;
  estimatedReadTime: number; // بالدقائق
  keyPoints: string[];
  suggestedImprovements?: string[];
}

/**
 * إحصائيات الاعتراضات
 */
export interface AppealStats {
  total: number;
  byStatus: Record<AppealStatus, number>;
  byTemplate: Record<AppealTemplate, number>;
  successRate: number; // نسبة النجاح
  averageResponseTime: number; // بالأيام
  totalRecoveredAmount: number;
  trend: Array<{
    month: string;
    submitted: number;
    approved: number;
    denied: number;
    recovered: number;
  }>;
}
