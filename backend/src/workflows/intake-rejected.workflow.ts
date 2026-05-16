/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف intake-rejected.workflow.ts — سير عمل استلام المطالبات المرفوضة
 * Intake Rejected Claims Workflow
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * يُنظّم خطوات استلام ومعالجة المطالبات المرفوضة:
 *
 *   الخطوة 1: استلام المطالبة (يدوي / استيراد / API)
 *   الخطوة 2: التحقق الأولي من صحة البيانات
 *   الخطوة 3: تسجيل في قاعدة البيانات
 *   الخطوة 4: إشعار المستخدم
 *
 * TODO: ربط بـ Workflow Engine (مثل Temporal / BullMQ)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { IBaseEntity } from '../common/interfaces/base-entity.interface';

/**
 * حالات سير عمل الاستلام
 */
export type IntakeStatus =
  | 'RECEIVED'         // تم الاستلام
  | 'VALIDATING'       // قيد التحقق
  | 'VALID'            // صالح — جاهز للتحليل
  | 'INVALID'          // غير صالح — يحتاج تصحيح
  | 'IMPORTED'         // مُستورد
  | 'FAILED';          // فشل الاستيراد

/**
 * سياق سير العمل (Context) — يُحفظ بين الخطوات
 */
export interface IntakeWorkflowContext {
  /** معرف سير العمل */
  workflowId: string;

  /** معرف العيادة */
  clinicId: string;

  /** مصدر المطالبة */
  source: 'MANUAL' | 'EDI_IMPORT' | 'EXCEL_IMPORT' | 'API';

  /** البيانات الخام */
  rawData: Record<string, unknown>;

  /** الملفات المرفقة */
  attachedFileIds: string[];

  /** نتائج كل خطوة */
  stepResults: IntakeStepResult[];

  /** الحالة الحالية */
  currentStatus: IntakeStatus;

  /** رسائل الأخطاء */
  errors: string[];

  /** وقت البدء */
  startedAt: Date;

  /** وقت الانتهاء */
  completedAt: Date | null;
}

/**
 * نتيجة خطوة واحدة
 */
export interface IntakeStepResult {
  stepNumber: number;
  stepName: string;
  status: 'SUCCESS' | 'FAILURE' | 'SKIPPED';
  message: string;
  executedAt: Date;
}

/**
 * سير عمل الاستلام — Workflow Orchestrator
 * TODO: تحويل إلى Class مع Dependency Injection
 */
export interface IIntakeRejectedWorkflow {
  /**
   * بدء سير عمل جديد
   */
  start(clinicId: string, source: IntakeWorkflowContext['source'], rawData: Record<string, unknown>): Promise<IntakeWorkflowContext>;

  /**
   * تنفيذ خطوة التحقق الأولي
   */
  validateStep(ctx: IntakeWorkflowContext): Promise<IntakeWorkflowContext>;

  /**
   * تنفيذ خطوة الحفظ
   */
  persistStep(ctx: IntakeWorkflowContext): Promise<IntakeWorkflowContext>;

  /**
   * تنفيذ خطوة الإشعار
   */
  notifyStep(ctx: IntakeWorkflowContext): Promise<IntakeWorkflowContext>;
}

// ─── Flow Diagram (ASCII) ─────────────────────────────
//
//   ┌──────────┐    ┌──────────┐    ┌──────────┐    ┌──────────┐
//   │ RECEIVED │───→│VALIDATING│───→│  VALID   │───→│ IMPORTED │
//   └──────────┘    └────┬─────┘    └──────────┘    └──────────┘
//                        │
//                        ▼
//                   ┌──────────┐
//                   │ INVALID  │
//                   └──────────┘
//
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
