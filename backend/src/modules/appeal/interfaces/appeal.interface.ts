/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف appeal.interface.ts — واجهات الاستئناف
 * Appeal Interfaces
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * الواجهات الأساسية لنموذج الاستئناف
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { IBaseEntity, IAuditableEntity } from '../../../common/interfaces/base-entity.interface';

// ───────────────────────────────────────────────────────
// أنواع مساعدة
// ───────────────────────────────────────────────────────

export type AppealStatus =
  | 'DRAFT'
  | 'PENDING_DOCS'
  | 'READY'
  | 'SUBMITTED'
  | 'UNDER_REVIEW'
  | 'APPROVED'
  | 'REJECTED'
  | 'ESCALATED'
  | 'WITHDRAWN';

export type SubmissionMethod = 'PORTAL' | 'EMAIL' | 'COURIER' | 'API';

export type AppealPriority = 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT';

// ───────────────────────────────────────────────────────
// واجهة الاستئناف الرئيسية
// ───────────────────────────────────────────────────────

/**
 * طلب الاستئناف — Appeal
 * يمثل محاولة واحدة للاستئناف على مطالبة مرفوضة
 */
export interface IAppeal extends IAuditableEntity {
  /** معرف المطالبة المرتبطة */
  claimId: string;

  /** معرف تحليل سبب الرفض */
  rootCauseAnalysisId: string;

  /** حالة الاستئناف */
  status: AppealStatus;

  /** أولوية الاستئناف */
  priority: AppealPriority;

  /** نص خطاب الاستئناف */
  appealLetterText: string;

  /** مسار ملف PDF في Storage */
  letterPdfPath: string | null;

  /** قائمة المستندات المطلوبة */
  requiredDocuments: string[];

  /** قائمة المستندات المرفقة (معرفات الملفات) */
  attachedDocumentIds: string[];

  /** تاريخ آخر موعد للتقديم (من شركة التأمين) */
  deadlineDate: Date | null;

  /** تاريخ التقديم الفعلي */
  submittedAt: Date | null;

  /** طريقة التقديم */
  submissionMethod: SubmissionMethod | null;

  /** تاريخ الاستجابة المتوقع */
  expectedResponseDate: Date | null;

  /** تاريخ الاستجابة الفعلي */
  actualResponseDate: Date | null;

  /** نتيجة الاستئناف (مقبول/مرفوض/جزئي) */
  outcome: 'APPROVED' | 'REJECTED' | 'PARTIAL' | 'PENDING' | null;

  /** مبلغ الاسترداد (إذا وُافق) */
  recoveredAmount: number | null;

  /** ملاحظات على النتيجة */
  outcomeNotes: string | null;

  /** هل تمت مراجعة AI؟ */
  aiReviewed: boolean;

  /** ملاحظات مراجعة AI */
  aiReviewNotes: string | null;
}

// ───────────────────────────────────────────────────────
// واجهة قالب خطاب الاستئناف
// ───────────────────────────────────────────────────────

/**
 * قالب لتوليد خطاب الاستئناف
 * يُستخدم في AI Prompt
 */
export interface IAppealLetterTemplate {
  /** معرف القالب */
  id: string;

  /** اسم القالب */
  name: string;

  /** نص القالب مع Placeholders */
  templateText: string;

  /** فئة سبب الرفض المرتبطة */
  applicableCategories: string[];

  /** اللغة (ar/en) */
  language: 'ar' | 'en';

  /** هل القالب نشط؟ */
  isActive: boolean;
}

// ───────────────────────────────────────────────────────
// واجهة خدمة الاستئناف (Contract)
// ───────────────────────────────────────────────────────

/**
 * عقد خدمة الاستئناف
 */
export interface IAppealService {
  /** إنشاء استئناف جديد */
  create(claimId: string, rootCauseAnalysisId: string): Promise<IAppeal>;

  /** توليد خطاب الاستئناف */
  generateLetter(appealId: string): Promise<{ pdfUrl: string }>;

  /** تقديم الاستئناف */
  submit(appealId: string): Promise<IAppeal>;

  /** تحديث حالة الاستئناف */
  updateStatus(appealId: string, status: AppealStatus): Promise<IAppeal>;
}
