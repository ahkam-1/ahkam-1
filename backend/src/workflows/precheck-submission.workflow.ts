/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف precheck-submission.workflow.ts — سير عمل الفحص المسبق
 * Pre-Check Submission Workflow
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * يُنظّم خطوات الفحص النهائي قبل تقديم الاستئناف:
 *
 *   الخطوة 1: فحص المستندات (Document Validation)
 *   الخطوة 2: فحص التكويد الطبي (ICD-10 / CPT Verification)
 *   الخطوة 3: فحص التكرار (Duplicate Detection)
 *   الخطوة 4: فحص المواعيد النهائية (Deadline Check)
 *   الخطوة 5: فحص التوافق مع البوليصة (Policy Compliance)
 *   الخطوة 6: تقرير الجاهزية (Readiness Report)
 *
 * TODO: ربط بـ Workflow Engine + Rules Engine
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

// ─── Types ──────────────────────────────────────────────

export type PrecheckWorkflowStatus =
  | 'RUNNING'          // قيد التنفيذ
  | 'PASSED'           // اجتاز جميع الاختبارات
  | 'PASSED_WITH_WARNINGS' // نجح مع تحذيرات
  | 'FAILED'           // فشل — يحتاج إصلاح
  | 'BLOCKED';         // ممنوع — توجد أخطاء حرجة

export interface PrecheckWorkflowContext {
  workflowId: string;
  clinicId: string;
  claimId: string;
  appealId: string;
  status: PrecheckWorkflowStatus;
  checks: PrecheckCheckItem[];
  overallScore: number; // نسبة الجاهزية (0-100)
  isReadyForSubmission: boolean;
  startedAt: Date;
  completedAt: Date | null;
}

export interface PrecheckCheckItem {
  checkId: string;
  checkName: string;
  status: 'PASS' | 'FAIL' | 'WARNING' | 'SKIPPED';
  severity: 'ERROR' | 'WARNING' | 'INFO';
  message: string;
  fixSuggestions: string[];
  executionTimeMs: number;
  executedAt: Date;
}

// ─── Workflow Interface ─────────────────────────────────

export interface IPrecheckSubmissionWorkflow {
  /** بدء سير عمل فحص مسبق */
  start(clinicId: string, claimId: string, appealId: string): Promise<PrecheckWorkflowContext>;

  /** الخطوة 1: فحص المستندات */
  validateDocumentsStep(ctx: PrecheckWorkflowContext): Promise<PrecheckWorkflowContext>;

  /** الخطوة 2: فحص التكويد */
  validateCodingStep(ctx: PrecheckWorkflowContext): Promise<PrecheckWorkflowContext>;

  /** الخطوة 3: فحص التكرار */
  checkDuplicatesStep(ctx: PrecheckWorkflowContext): Promise<PrecheckWorkflowContext>;

  /** الخطوة 4: فحص المواعيد */
  checkDeadlineStep(ctx: PrecheckWorkflowContext): Promise<PrecheckWorkflowContext>;

  /** الخطوة 5: فحص التوافق مع البوليصة */
  validatePolicyStep(ctx: PrecheckWorkflowContext): Promise<PrecheckWorkflowContext>;

  /** الخطوة 6: توليد تقرير الجاهزية */
  generateReportStep(ctx: PrecheckWorkflowContext): Promise<PrecheckWorkflowContext>;

  /** تقييم النتيجة النهائية */
  evaluate(ctx: PrecheckWorkflowContext): Promise<PrecheckWorkflowContext>;
}

// ─── Flow Diagram (ASCII) ─────────────────────────────
//
//   ┌─────────┐     ┌──────────────────┐
//   │ RUNNING │────→│ 1. validateDocs  │
//   └─────────┘     └────────┬─────────┘
//                            ▼
//                   ┌──────────────────┐
//                   │ 2. validateCoding│
//                   └────────┬─────────┘
//                            ▼
//                   ┌──────────────────┐
//                   │ 3. checkDuplicates│
//                   └────────┬─────────┘
//                            ▼
//                   ┌──────────────────┐
//                   │ 4. checkDeadline │
//                   └────────┬─────────┘
//                            ▼
//                   ┌──────────────────┐
//                   │ 5. validatePolicy│
//                   └────────┬─────────┘
//                            ▼
//                   ┌──────────────────┐
//                   │ 6. genReport     │
//                   └────────┬─────────┘
//                            ▼
//                    ┌───────┴────────┐
//                    ▼                ▼
//              ┌──────────┐     ┌──────────┐
//              │  PASSED  │     │  FAILED  │
//              └──────────┘     └──────────┘
//
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
