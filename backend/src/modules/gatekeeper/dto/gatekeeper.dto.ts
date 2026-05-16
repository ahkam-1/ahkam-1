/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف gatekeeper.dto.ts — كائنات نقل البيانات للتحقق
 * Gatekeeper DTOs
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import {
  IsString,
  IsUUID,
  IsOptional,
  IsEnum,
  IsArray,
  IsBoolean,
  IsNumber,
  IsDate,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// ───────────────────────────────────────────────────────
// أنواع مساعدة
// ───────────────────────────────────────────────────────

/** نتيجة اختبار تحقق */
export type CheckResult = 'PASS' | 'FAIL' | 'WARNING' | 'SKIP';

/** شكل الخطورة */
export type CheckSeverity = 'ERROR' | 'WARNING' | 'INFO';

// ───────────────────────────────────────────────────────
// DTO: طلب فحص شامل (Request)
// ───────────────────────────────────────────────────────

export class PrecheckRequestDto {
  @ApiProperty({ description: 'معرف المطالبة' })
  @IsUUID()
  claimId!: string;

  @ApiProperty({ description: 'معرف تحليل السبب', required: false })
  @IsOptional()
  @IsUUID()
  rootCauseAnalysisId?: string;

  @ApiProperty({ description: 'معرفات الملفات المرفقة', type: [String] })
  @IsUUID('4', { each: true })
  attachedFileIds!: string[];
}

// ───────────────────────────────────────────────────────
// DTO: نتيجة الفحص (Response)
// ───────────────────────────────────────────────────────

export class PrecheckCheckItemDto {
  @ApiProperty({ description: 'اسم اختبار التحقق' })
  @IsString()
  checkName!: string;

  @ApiProperty({ description: 'وصف الاختبار' })
  @IsString()
  description!: string;

  @ApiProperty({ description: 'النتيجة', enum: ['PASS', 'FAIL', 'WARNING', 'SKIP'] })
  @IsEnum(['PASS', 'FAIL', 'WARNING', 'SKIP'] as const)
  result!: CheckResult;

  @ApiProperty({ description: 'شكل الخطورة', enum: ['ERROR', 'WARNING', 'INFO'] })
  @IsEnum(['ERROR', 'WARNING', 'INFO'] as const)
  severity!: CheckSeverity;

  @ApiProperty({ description: 'رسالة توضيحية', required: false })
  @IsOptional()
  @IsString()
  message?: string;

  @ApiProperty({ description: 'خطوات الإصلاح المقترحة', type: [String], required: false })
  @IsOptional()
  @IsString({ each: true })
  fixSuggestions?: string[];
}

export class PrecheckResponseDto {
  @ApiProperty({ description: 'معرف المطالبة' })
  @IsUUID()
  claimId!: string;

  @ApiProperty({ description: 'هل المطالبة جاهزة للتقديم؟' })
  @IsBoolean()
  isReadyForSubmission!: boolean;

  @ApiProperty({ description: 'نسبة الجاهزية (0-100)' })
  @IsNumber()
  readinessScore!: number;

  @ApiProperty({ description: 'نتائج الاختبارات', type: [PrecheckCheckItemDto] })
  @IsArray()
  checks!: PrecheckCheckItemDto[];

  @ApiProperty({ description: 'عدد الاختبارات الناجحة' })
  @IsNumber()
  passedChecks!: number;

  @ApiProperty({ description: 'عدد الاختبارات الفاشلة' })
  @IsNumber()
  failedChecks!: number;

  @ApiProperty({ description: 'عدد التحذيرات' })
  @IsNumber()
  warningCount!: number;

  @ApiProperty({ description: 'تاريخ الفحص' })
  @IsDate()
  checkedAt!: Date;
}

// ───────────────────────────────────────────────────────
// DTO: فحص المستندات (Request)
// ───────────────────────────────────────────────────────

export class DocumentCheckDto {
  @ApiProperty({ description: 'معرف المطالبة' })
  @IsUUID()
  claimId!: string;

  @ApiProperty({ description: 'معرفات الملفات المرفقة', type: [String] })
  @IsUUID('4', { each: true })
  fileIds!: string[];
}

// ───────────────────────────────────────────────────────
// DTO: فحص التكويد (Request)
// ───────────────────────────────────────────────────────

export class CodingCheckDto {
  @ApiProperty({ description: 'معرف المطالبة' })
  @IsUUID()
  claimId!: string;

  @ApiProperty({ description: 'أكواد ICD-10', type: [String] })
  @IsString({ each: true })
  icd10Codes!: string[];

  @ApiProperty({ description: 'أكواد CPT/HCPCS', type: [String] })
  @IsString({ each: true })
  cptCodes!: string[];
}

// ───────────────────────────────────────────────────────
// DTO: قاعدة تحقق (Response)
// ───────────────────────────────────────────────────────

export class ValidationRuleDto {
  @ApiProperty({ description: 'معرف القاعدة' })
  @IsUUID()
  id!: string;

  @ApiProperty({ description: 'اسم القاعدة' })
  @IsString()
  name!: string;

  @ApiProperty({ description: 'الوصف' })
  @IsString()
  description!: string;

  @ApiProperty({ description: 'نوع القاعدة', example: 'DOCUMENT_CHECK' })
  @IsString()
  ruleType!: string;

  @ApiProperty({ description: 'الشروط (JSON)' })
  conditions!: Record<string, unknown>;

  @ApiProperty({ description: 'رسالة الخطأ عند الفشل' })
  @IsString()
  errorMessage!: string;

  @ApiProperty({ description: 'شكل الخطورة', enum: ['ERROR', 'WARNING', 'INFO'] })
  @IsEnum(['ERROR', 'WARNING', 'INFO'] as const)
  severity!: CheckSeverity;

  @ApiProperty({ description: 'هل القاعدة نشطة؟' })
  @IsBoolean()
  isActive!: boolean;

  @ApiProperty({ description: 'ترتيب التنفيذ' })
  @IsNumber()
  sortOrder!: number;
}
