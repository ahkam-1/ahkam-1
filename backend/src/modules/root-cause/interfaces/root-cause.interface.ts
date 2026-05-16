/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف root-cause.interface.ts — واجهات تحليل أسباب الرفض
 * Root Cause Analysis Interfaces
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * الواجهات الأساسية لنموذج تحليل الأسباب
 * تُستخدم في TypeORM Entity + Service Contracts
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { IBaseEntity } from '../../../common/interfaces/base-entity.interface';

// ───────────────────────────────────────────────────────
// أنواع مساعدة
// ───────────────────────────────────────────────────────

export type RejectionCategory =
  | 'MISSING_DOCUMENTS'
  | 'INCORRECT_CODING'
  | 'COVERAGE_EXCLUDED'
  | 'PRIOR_AUTHORIZATION'
  | 'POLICY_EXPIRED'
  | 'BENEFIT_LIMIT_REACHED'
  | 'DUPLICATE_CLAIM'
  | 'INCOMPLETE_INFORMATION'
  | 'OTHER';

export type RejectionSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

export type AppealPotential = 'STRONG' | 'MODERATE' | 'WEAK' | 'NOT_APPLICABLE';

// ───────────────────────────────────────────────────────
// واجهة تحليل السبب الجذري
// ───────────────────────────────────────────────────────

/**
 * واجهة تحليل سبب الرفض — المفتاح الأساسي للمنصة
 * كل مطالبة مرفوضة لها تحليل واحد أو أكثر
 */
export interface IRootCauseAnalysis extends IBaseEntity {
  /** معرف المطالبة المرتبطة */
  claimId: string;

  /** النص الأصلي لقرار الرفض */
  rejectionText: string;

  /** السبب الجذري المستخرج (من AI أو يدوي) */
  rootCause: string;

  /** فئة السبب */
  category: RejectionCategory;

  /** شدة السبب */
  severity: RejectionSeverity;

  /** إمكانية الاستئناف */
  appealPotential: AppealPotential;

  /** نسبة الثقة في التحليل (0.0 إلى 1.0) */
  confidenceScore: number;

  /** نموذج AI المستخدم (للتتبع) */
  aiModelVersion: string;

  /** خطوات التصحيح المقترحة */
  recommendedActions: string[];

  /** هل تم المراجعة يدوياً؟ */
  isManuallyReviewed: boolean;

  /** ملاحظات المراجع */
  reviewerNotes: string | null;

  /** معرف المحلل (AI أو مستخدم) */
  analyzedBy: string;

  /** تاريخ التحليل */
  readonly analyzedAt: Date;
}

// ───────────────────────────────────────────────────────
// واجهة فئة الأسباب
// ───────────────────────────────────────────────────────

/**
 * فئة مسبقة التعريف لأسباب الرفض
 * تُستخدم في Training Data للـ AI
 */
export interface IRootCauseCategory extends IBaseEntity {
  /** المعرّف الفني (مثال: MISSING_DOCUMENTS) */
  code: string;

  /** الاسم بالعربية */
  nameAr: string;

  /** الاسم بالإنجليزية */
  nameEn: string;

  /** الوصف التفصيلي */
  description: string;

  /** نسبة نجاح الاستئناف التاريخية */
  averageAppealSuccessRate: number;

  /** هل الفئة نشطة؟ */
  isActive: boolean;

  /** ترتيب العرض */
  sortOrder: number;
}

// ───────────────────────────────────────────────────────
// واجهة خدمة التحليل (Contract)
// ───────────────────────────────────────────────────────

/**
 * عقد خدمة تحليل الأسباب
 * يضمن توافق أي Implementation (AI أو Manual)
 */
export interface IRootCauseAnalysisService {
  /** تحليل سبب رفض جديد */
  analyze(claimId: string, rejectionText: string): Promise<IRootCauseAnalysis>;

  /** تقييم إمكانية الاستئناف */
  assessAppealPotential(analysisId: string): Promise<AppealPotential>;

  /** الحصول على التحليلات حسب المطالبة */
  getByClaimId(claimId: string): Promise<IRootCauseAnalysis[]>;
}
