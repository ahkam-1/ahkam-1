/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف claim.entity.ts — كيان المطالبة الطبية
 * Claim Entity (TypeORM)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * يمبل مطالبة طبية مرفوضة — الكيان المركزي في المنصة
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  UpdateDateColumn,
  DeleteDateColumn,
} from 'typeorm';

/**
 * حالة المطالبة
 */
export type ClaimStatus =
  | 'NEW'              // جديدة — مُستوردة حديثاً
  | 'PENDING_ANALYSIS' // قيد التحليل
  | 'ANALYZED'         // تم التحليل
  | 'PENDING_PRECHECK' // قيد التحقق المسبق
  | 'READY_FOR_APPEAL' // جاهزة للاستئناف
  | 'APPEAL_DRAFT'     // استئناف قيد الإعداد
  | 'APPEAL_SUBMITTED' // تم التقديم
  | 'UNDER_REVIEW'     // قيد المراجعة
  | 'APPROVED'         // مقبولة
  | 'REJECTED'         // مرفوضة نهائياً
  | 'ESCALATED';       // مُحالة

/**
 * كيان المطالبة — TypeORM Entity
 */
@Entity({ name: 'claims', schema: 'public' })
export class Claim {
  // ── Primary Key ─────────────────────────────────────
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  // ── Reference Numbers ───────────────────────────────
  @Column({ type: 'varchar', length: 100, name: 'claim_number' })
  claimNumber!: string; // رقم المطالبة من النظام الطبي

  @Column({ type: 'varchar', length: 100, name: 'insurer_reference', nullable: true })
  insurerReference: string | null = null; // رقم المرجع عند شركة التأمين

  // ── Relationships ───────────────────────────────────
  @Column({ type: 'uuid', name: 'clinic_id' })
  clinicId!: string;

  @Column({ type: 'uuid', name: 'insurer_id' })
  insurerId!: string;

  // ── Patient Info ────────────────────────────────────
  @Column({ type: 'varchar', length: 50, name: 'patient_id' })
  patientId!: string; // رقم الملف الطبي (MRN)

  @Column({ type: 'varchar', length: 200, name: 'patient_name' })
  patientName!: string;

  @Column({ type: 'varchar', length: 20, name: 'patient_phone', nullable: true })
  patientPhone: string | null = null;

  // ── Service Info ────────────────────────────────────
  @Column({ type: 'text', name: 'service_description' })
  serviceDescription!: string;

  @Column({ type: 'varchar', length: 50, name: 'service_code', nullable: true })
  serviceCode: string | null = null; // CPT/HCPCS code

  @Column({ type: 'varchar', length: 20, array: true, name: 'icd10_codes', default: '{}' })
  icd10Codes: string[] = []; // أكواد التشخيص

  // ── Financial Info ──────────────────────────────────
  @Column({ type: 'decimal', precision: 12, scale: 2, name: 'claimed_amount' })
  claimedAmount!: number; // المبلغ المطالب به

  @Column({ type: 'decimal', precision: 12, scale: 2, name: 'approved_amount', default: 0 })
  approvedAmount: number = 0; // المبلغ المعتمد (إن وُجد)

  @Column({ type: 'decimal', precision: 12, scale: 2, name: 'rejected_amount', default: 0 })
  rejectedAmount: number = 0; // المبلغ المرفوض

  // ── Dates ───────────────────────────────────────────
  @Column({ type: 'date', name: 'service_date' })
  serviceDate!: Date;

  @Column({ type: 'date', name: 'submission_date', nullable: true })
  submissionDate: Date | null = null; // تاريخ التقديم لشركة التأمين

  @Column({ type: 'date', name: 'rejection_date', nullable: true })
  rejectionDate: Date | null = null; // تاريخ استلام الرفض

  @Column({ type: 'date', name: 'appeal_deadline', nullable: true })
  appealDeadline: Date | null = null; // آخر موعد للاستئناف

  // ── Status ──────────────────────────────────────────
  @Column({
    type: 'enum',
    enum: [
      'NEW', 'PENDING_ANALYSIS', 'ANALYZED', 'PENDING_PRECHECK',
      'READY_FOR_APPEAL', 'APPEAL_DRAFT', 'APPEAL_SUBMITTED',
      'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'ESCALATED',
    ],
    default: 'NEW',
  })
  status!: ClaimStatus;

  // ── Rejection Info ──────────────────────────────────
  @Column({ type: 'text', name: 'rejection_reason_text', nullable: true })
  rejectionReasonText: string | null = null; // نص سبب الرفض الأصلي

  @Column({ type: 'uuid', name: 'root_cause_analysis_id', nullable: true })
  rootCauseAnalysisId: string | null = null;

  // ── Provider Info ───────────────────────────────────
  @Column({ type: 'varchar', length: 100, name: 'provider_name', nullable: true })
  providerName: string | null = null; // اسم الطبيب المعالج

  @Column({ type: 'varchar', length: 50, name: 'provider_license', nullable: true })
  providerLicense: string | null = null; // رقم ترخيص الطبيب

  // ── Metadata ────────────────────────────────────────
  @Column({ type: 'varchar', length: 50, name: 'source', default: 'MANUAL' })
  source: string = 'MANUAL'; // مصدر المطالبة (MANUAL / IMPORT_EDI / IMPORT_EXCEL / API)

  @Column({ type: 'jsonb', name: 'raw_data', nullable: true })
  rawData: Record<string, unknown> | null = null; // البيانات الخام من الاستيراد

  @Column({ type: 'text', name: 'notes', nullable: true })
  notes: string | null = null;

  // ── Timestamps ──────────────────────────────────────
  @CreateDateColumn({ name: 'created_at' })
  readonly createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  readonly updatedAt!: Date;

  @DeleteDateColumn({ name: 'deleted_at' })
  deletedAt: Date | null = null;
}
