/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف prepare-appeal.workflow.ts — سير عمل إعداد الاستئناف
 * Prepare Appeal Workflow
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * يُنظّم خطوات إعداد طلب الاستئناف:
 *
 *   الخطوة 1: تحليل سبب الرفض (Root Cause Analysis)
 *   الخطوة 2: تقييم إمكانية الاستئناف (Appeal Potential)
 *   الخطوة 3: جمع المستندات المطلوبة (Document Collection)
 *   الخطوة 4: توليد خطاب الاستئناف (AI Letter Generation)
 *   الخطوة 5: مراجعة قانونية (Legal Review)
 *   الخطوة 6: موافقة نهائية (Final Approval)
 *   الخطوة 7: إعداد للتقديم (Submission Preparation)
 *
 * TODO: ربط بـ Workflow Engine
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

// ─── Types ──────────────────────────────────────────────

export type AppealWorkflowStatus =
  | 'ANALYZING'        // قيد التحليل
  | 'ASSESSED'         // تم التقييم — قابل/غير قابل
  | 'GATHERING_DOCS'   // جمع المستندات
  | 'GENERATING_LETTER' // توليد الخطاب
  | 'REVIEWING'        // قيد المراجعة
  | 'APPROVED'         // مُعتمد — جاهز
  | 'REJECTED'         // مرفوض — لا يوجد مبرر كافي
  | 'READY_TO_SUBMIT'; // جاهز للتقديم

export interface AppealWorkflowContext {
  workflowId: string;
  clinicId: string;
  claimId: string;
  rootCauseAnalysisId: string;
  appealId: string | null;
  status: AppealWorkflowStatus;
  steps: AppealStepResult[];
  generatedLetterText: string | null;
  requiredDocumentIds: string[];
  reviewerNotes: string | null;
  startedAt: Date;
  completedAt: Date | null;
}

export interface AppealStepResult {
  stepNumber: number;
  stepName: string;
  status: 'SUCCESS' | 'FAILURE' | 'PENDING' | 'WAITING_FOR_INPUT';
  output: Record<string, unknown>;
  executedAt: Date;
}

// ─── Workflow Interface ─────────────────────────────────

export interface IPrepareAppealWorkflow {
  /** بدء سير عمل إعداد استئناف */
  start(clinicId: string, claimId: string, rootCauseAnalysisId: string): Promise<AppealWorkflowContext>;

  /** الخطوة 1: تحليل السبب */
  analyzeStep(ctx: AppealWorkflowContext): Promise<AppealWorkflowContext>;

  /** الخطوة 2: تقييم إمكانية الاستئناف */
  assessAppealStep(ctx: AppealWorkflowContext): Promise<AppealWorkflowContext>;

  /** الخطوة 3: جمع المستندات */
  gatherDocumentsStep(ctx: AppealWorkflowContext): Promise<AppealWorkflowContext>;

  /** الخطوة 4: توليد الخطاب */
  generateLetterStep(ctx: AppealWorkflowContext): Promise<AppealWorkflowContext>;

  /** الخطوة 5: مراجعة قانونية */
  legalReviewStep(ctx: AppealWorkflowContext, reviewerId: string): Promise<AppealWorkflowContext>;

  /** الخطوة 6: الموافقة النهائية */
  approveStep(ctx: AppealWorkflowContext, approverId: string): Promise<AppealWorkflowContext>;

  /** الحصول على حالة سير العمل */
  getStatus(workflowId: string): Promise<AppealWorkflowContext>;
}

// ─── Flow Diagram (ASCII) ─────────────────────────────
//
//   ┌───────────┐    ┌───────────┐    ┌───────────────┐
//   │ ANALYZING │───→│ ASSESSED  │───→│ GATHERING_DOCS│
//   └───────────┘    └─────┬─────┘    └───────┬───────┘
//                          │                    │
//                     ┌────▼────┐              ▼
//                     │REJECTED │      ┌───────────────┐
//                     └─────────┘      │GENERATING_LET.│
//                                      └───────┬───────┘
//                                              ▼
//                                      ┌───────────────┐
//                                      │   REVIEWING   │
//                                      └───────┬───────┘
//                                              │
//                          ┌───────────────────┼───────────────────┐
//                          ▼                   ▼                   ▼
//                   ┌─────────────┐    ┌─────────────┐    ┌──────────────┐
//                   │   APPROVED  │    │   REJECTED  │    │READY_TO_SUBMIT│
//                   └─────────────┘    └─────────────┘    └──────────────┘
//
// ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
