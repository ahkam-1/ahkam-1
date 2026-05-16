/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف gatekeeper.interface.ts — واجهات التحقق المسبق
 * Gatekeeper Interfaces
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { IBaseEntity } from '../../../common/interfaces/base-entity.interface';

// ───────────────────────────────────────────────────────
// أنواع مساعدة
// ───────────────────────────────────────────────────────

export type CheckResult = 'PASS' | 'FAIL' | 'WARNING' | 'SKIP';
export type CheckSeverity = 'ERROR' | 'WARNING' | 'INFO';

// ───────────────────────────────────────────────────────
// واجهة نتيجة فحص مفرد
// ───────────────────────────────────────────────────────

/**
 * نتيجة اختبار تحقق واحد
 */
export interface IValidationCheck {
  /** معرّف الاختبار */
  checkId: string;

  /** الاسم */
  checkName: string;

  /** الوصف */
  description: string;

  /** النتيجة */
  result: CheckResult;

  /** الخطورة */
  severity: CheckSeverity;

  /** الرسالة */
  message: string;

  /** اقتراحات الإصلاح */
  fixSuggestions: string[];

  /** وقت التنفيذ (ms) */
  executionTimeMs: number;
}

// ───────────────────────────────────────────────────────
// واجهة تقرير فحص شامل
// ───────────────────────────────────────────────────────

/**
 * تقرير التحقق الشامل (Pre-Check Report)
 */
export interface IPrecheckReport extends IBaseEntity {
  /** معرف المطالبة */
  claimId: string;

  /** هل جاهزة للتقديم؟ */
  isReadyForSubmission: boolean;

  /** نسبة الجاهزية (0.0 إلى 1.0) */
  readinessScore: number;

  /** قائمة الاختبارات */
  checks: IValidationCheck[];

  /** عدد الناجح */
  passedCount: number;

  /** عدد الفاشل */
  failedCount: number;

  /** عدد التحذيرات */
  warningCount: number;

  /** ملاحظات عامة */
  generalNotes: string;
}

// ───────────────────────────────────────────────────────
// واجهة قاعدة تحقق (Rules Engine)
// ───────────────────────────────────────────────────────

/**
 * قاعدة تحقق قابلة للتخصيص
 */
export interface IValidationRule extends IBaseEntity {
  /** الاسم */
  name: string;

  /** الوصف */
  description: string;

  /** نوع القاعدة */
  ruleType: 'DOCUMENT_CHECK' | 'CODING_CHECK' | 'POLICY_CHECK' | 'DUPLICATE_CHECK' | 'DEADLINE_CHECK' | 'CUSTOM';

  /** الشروط (JSON Logic) */
  conditions: Record<string, unknown>;

  /** رسالة الخطأ */
  errorMessage: string;

  /** الخطورة */
  severity: CheckSeverity;

  /** هل نشطة؟ */
  isActive: boolean;

  /** ترتيب التنفيذ */
  sortOrder: number;

  /** معرف العيادة (null = عامة لجميع العيادات) */
  clinicId: string | null;
}

// ───────────────────────────────────────────────────────
// واجهة خدمة Gatekeeper
// ───────────────────────────────────────────────────────

export interface IGatekeeperService {
  /** فحص شامل */
  runPrecheck(claimId: string): Promise<IPrecheckReport>;

  /** فحص المستندات */
  validateDocuments(claimId: string, fileIds: string[]): Promise<IValidationCheck[]>;

  /** فحص التكويد */
  validateCoding(claimId: string, icd10Codes: string[], cptCodes: string[]): Promise<IValidationCheck[]>;

  /** فحص التكرار */
  checkDuplicates(claimId: string): Promise<IValidationCheck>;
}
