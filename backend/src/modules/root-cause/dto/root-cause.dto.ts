/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف root-cause.dto.ts — كائنات نقل البيانات لتحليل الأسباب
 * Root Cause Analysis DTOs
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * DTOs للطلبات (Request) والاستجابات (Response)
 * جميع الحقول مُعلّمة بـ class-validator للتحقق التلقائي
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { IsString, IsUUID, IsOptional, IsEnum, IsNumber, IsBoolean } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

// ───────────────────────────────────────────────────────
// أنواع داخلية مشتركة
// ───────────────────────────────────────────────────────

/**
 * فئات أسباب الرفض
 */
export type RejectionCategory =
  | 'MISSING_DOCUMENTS'      // ناقص مستندات
  | 'INCORRECT_CODING'       // خطأ في التكويد الطبي
  | 'COVERAGE_EXCLUDED'      // غير مغطى بالبوليصة
  | 'PRIOR_AUTHORIZATION'    // يحتاج موافقة مسبقة
  | 'POLICY_EXPIRED'         // انتهت البوليصة
  | 'BENEFIT_LIMIT_REACHED'  // تجاوز الحد
  | 'DUPLICATE_CLAIM'        // مطالبة مكررة
  | 'INCOMPLETE_INFORMATION' // بيانات ناقصة
  | 'OTHER';                 // أخرى

/**
 * شدة سبب الرفض
 */
export type RejectionSeverity = 'LOW' | 'MEDIUM' | 'HIGH' | 'CRITICAL';

/**
 * إمكانية الاستئناف
 */
export type AppealPotential = 'STRONG' | 'MODERATE' | 'WEAK' | 'NOT_APPLICABLE';

// ───────────────────────────────────────────────────────
// DTO: طلب التحليل (Request)
// ───────────────────────────────────────────────────────

export class AnalyzeRejectionDto {
  @ApiProperty({
    description: 'معرف المطالبة المرفوضة',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @IsUUID('4', { message: 'معرف المطالبة يجب أن يكون UUID صالحاً' })
  claimId!: string;

  @ApiProperty({
    description: 'نص قرار الرفض من شركة التأمين',
    example: 'الطلب مرفوض: الخدمة غير مغطاة ضمن البوليصة الحالية لعدم وجود إحالة من طبيب الأسرة',
    required: true,
  })
  @IsString({ message: 'نص القرار يجب أن يكون نصاً' })
  rejectionText!: string;

  @ApiProperty({
    description: 'سبب الرفض المختار يدوياً (اختياري)',
    example: 'COVERAGE_EXCLUDED',
    required: false,
  })
  @IsOptional()
  @IsString()
  manualCategory?: string;

  @ApiProperty({
    description: 'لغة نص القرض (ar/en) — للمساعدة في تحليل AI',
    example: 'ar',
    required: false,
  })
  @IsOptional()
  @IsString()
  language?: string;
}

// ───────────────────────────────────────────────────────
// DTO: استجابة التحليل (Response)
// ───────────────────────────────────────────────────────

export class RootCauseResponseDto {
  @ApiProperty({ description: 'معرف التحليل' })
  @IsUUID()
  id!: string;

  @ApiProperty({ description: 'معرف المطالبة' })
  @IsUUID()
  claimId!: string;

  @ApiProperty({
    description: 'السبب الجذري المستخرج',
    example: 'عدم وجود إحالة من طبيب الأسرة',
  })
  @IsString()
  rootCause!: string;

  @ApiProperty({ description: 'فئة السبب', enum: ['MISSING_DOCUMENTS', 'INCORRECT_CODING', 'COVERAGE_EXCLUDED', 'PRIOR_AUTHORIZATION', 'POLICY_EXPIRED', 'BENEFIT_LIMIT_REACHED', 'DUPLICATE_CLAIM', 'INCOMPLETE_INFORMATION', 'OTHER'] })
  @IsString()
  category!: RejectionCategory;

  @ApiProperty({ description: 'شدة السبب', enum: ['LOW', 'MEDIUM', 'HIGH', 'CRITICAL'] })
  @IsString()
  severity!: RejectionSeverity;

  @ApiProperty({
    description: 'إمكانية الاستئناف',
    enum: ['STRONG', 'MODERATE', 'WEAK', 'NOT_APPLICABLE'],
  })
  @IsString()
  appealPotential!: AppealPotential;

  @ApiProperty({
    description: 'نسبة الثقة في التحليل (0-1)',
    example: 0.92,
  })
  @IsNumber()
  confidenceScore!: number;

  @ApiProperty({
    description: 'خطوات التصحيح المقترحة',
    example: ['استخراج إحالة من طبيب الأسرة', 'إعادة تقديم المطالبة مع الإحالة'],
  })
  @IsString({ each: true })
  recommendedActions!: string[];

  @ApiProperty({ description: 'تاريخ التحليل' })
  analyzedAt!: Date;
}

// ───────────────────────────────────────────────────────
// DTO: فئة الأسباب
// ───────────────────────────────────────────────────────

export class RootCauseCategoryDto {
  @ApiProperty({ description: 'معرف الفئة' })
  @IsString()
  id!: string;

  @ApiProperty({ description: 'اسم الفئة بالعربية' })
  @IsString()
  nameAr!: string;

  @ApiProperty({ description: 'اسم الفئة بالإنجليزية' })
  @IsString()
  nameEn!: string;

  @ApiProperty({ description: 'الوصف' })
  @IsString()
  description!: string;

  @ApiProperty({ description: 'نسبة النجاح المتوقعة في الاستئناف', example: 0.75 })
  @IsNumber()
  averageAppealSuccessRate!: number;

  @ApiProperty({ description: 'هل الفئة نشطة؟' })
  @IsBoolean()
  isActive!: boolean;
}
