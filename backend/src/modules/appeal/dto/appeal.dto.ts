/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف appeal.dto.ts — كائنات نقل البيانات للاستئناف
 * Appeal DTOs
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * DTOs لطلبات واستجابات إدارة الاستئنافات
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import {
  IsString,
  IsUUID,
  IsOptional,
  IsEnum,
  IsArray,
  IsDate,
  IsBoolean,
  IsNumber,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// ───────────────────────────────────────────────────────
// أنواع مساعدة
// ───────────────────────────────────────────────────────

/** حالة الاستئناف */
export type AppealStatus =
  | 'DRAFT'           // مسودة — قيد الإعداد
  | 'PENDING_DOCS'    // بانتظار المستندات
  | 'READY'           // جاهز للتقديم
  | 'SUBMITTED'       // مُقدم
  | 'UNDER_REVIEW'    // قيد المراجعة لدى التأمين
  | 'APPROVED'        // مقبول
  | 'REJECTED'        // مرفوض
  | 'ESCALATED'       // مُحال للدرجة الثانية
  | 'WITHDRAWN';      // مُنسحب

/** طريقة الإرسال */
export type SubmissionMethod = 'PORTAL' | 'EMAIL' | 'COURIER' | 'API';

// ───────────────────────────────────────────────────────
// DTO: إنشاء استئناف (Request)
// ───────────────────────────────────────────────────────

export class CreateAppealDto {
  @ApiProperty({ description: 'معرف المطالبة المرفوضة' })
  @IsUUID()
  claimId!: string;

  @ApiProperty({ description: 'معرف تحليل سبب الرفض' })
  @IsUUID()
  rootCauseAnalysisId!: string;

  @ApiProperty({
    description: 'نص إضافي لشرح الظروف (يُستخدم في خطاب الاستئناف)',
    required: false,
  })
  @IsOptional()
  @IsString()
  additionalContext?: string;

  @ApiProperty({
    description: 'معرفات الملفات المرفقة',
    type: [String],
    required: false,
  })
  @IsOptional()
  @IsUUID('4', { each: true })
  attachedFileIds?: string[];
}

// ───────────────────────────────────────────────────────
// DTO: استجابة الاستئناف (Response)
// ───────────────────────────────────────────────────────

export class AppealResponseDto {
  @ApiProperty({ description: 'معرف الاستئناف' })
  @IsUUID()
  id!: string;

  @ApiProperty({ description: 'معرف المطالبة' })
  @IsUUID()
  claimId!: string;

  @ApiProperty({ description: 'معرف تحليل السبب' })
  @IsUUID()
  rootCauseAnalysisId!: string;

  @ApiProperty({ description: 'حالة الاستئناف', enum: ['DRAFT', 'PENDING_DOCS', 'READY', 'SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'ESCALATED', 'WITHDRAWN'] })
  @IsEnum(['DRAFT', 'PENDING_DOCS', 'READY', 'SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'ESCALATED', 'WITHDRAWN'] as const)
  status!: AppealStatus;

  @ApiProperty({ description: 'نص خطاب الاستئناف' })
  @IsString()
  appealLetterText!: string;

  @ApiProperty({ description: 'رابط تحميل خطاب الاستئناف PDF' })
  @IsString()
  letterPdfUrl!: string;

  @ApiProperty({ description: 'المستندات المطلوبة' })
  @IsArray()
  @IsString({ each: true })
  requiredDocuments!: string[];

  @ApiProperty({ description: 'المستندات المرفقة' })
  @IsArray()
  @IsString({ each: true })
  attachedDocuments!: string[];

  @ApiProperty({ description: 'تاريخ آخر موعد للتقديم' })
  @IsDate()
  deadlineDate!: Date;

  @ApiProperty({ description: 'تاريخ التقديم الفعلي', required: false })
  @IsOptional()
  @IsDate()
  submittedAt?: Date;

  @ApiProperty({ description: 'تاريخ الاستجابة المتوقع' })
  @IsDate()
  expectedResponseDate!: Date;

  @ApiProperty({ description: 'طريقة الإرسال', enum: ['PORTAL', 'EMAIL', 'COURIER', 'API'] })
  @IsEnum(['PORTAL', 'EMAIL', 'COURIER', 'API'] as const)
  submissionMethod!: SubmissionMethod;

  @ApiProperty({ description: 'تاريخ الإنشاء' })
  createdAt!: Date;

  @ApiProperty({ description: 'تاريخ آخر تحديث' })
  updatedAt!: Date;
}

// ───────────────────────────────────────────────────────
// DTO: تحديث الحالة (Request)
// ───────────────────────────────────────────────────────

export class UpdateAppealStatusDto {
  @ApiProperty({
    description: 'الحالة الجديدة',
    enum: ['DRAFT', 'PENDING_DOCS', 'READY', 'SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'ESCALATED', 'WITHDRAWN'],
  })
  @IsEnum(['DRAFT', 'PENDING_DOCS', 'READY', 'SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'ESCALATED', 'WITHDRAWN'] as const)
  status!: AppealStatus;

  @ApiProperty({ description: 'ملاحظات على التحديث', required: false })
  @IsOptional()
  @IsString()
  notes?: string;
}

// ───────────────────────────────────────────────────────
// DTO: فلاتر البحث (Request)
// ───────────────────────────────────────────────────────

export class AppealFiltersDto {
  @ApiProperty({ description: 'تصفية بالحالة', required: false })
  @IsOptional()
  @IsEnum(['DRAFT', 'PENDING_DOCS', 'READY', 'SUBMITTED', 'UNDER_REVIEW', 'APPROVED', 'REJECTED', 'ESCALATED', 'WITHDRAWN'] as const)
  status?: AppealStatus;

  @ApiProperty({ description: 'تصفية بمعرف العيادة', required: false })
  @IsOptional()
  @IsUUID()
  clinicId?: string;

  @ApiProperty({ description: 'تصفية بمعرف شركة التأمين', required: false })
  @IsOptional()
  @IsUUID()
  insurerId?: string;

  @ApiProperty({ description: 'من تاريخ', required: false })
  @IsOptional()
  fromDate?: Date;

  @ApiProperty({ description: 'إلى تاريخ', required: false })
  @IsOptional()
  toDate?: Date;
}
