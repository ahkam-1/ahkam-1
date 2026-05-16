/**
 * DTO: Rejected Claims Query
 * نموذج الاستعلام عن المطالبات المرفوضة
 * 
 * يستخدم في نقطة النهاية GET /claims/rejected
 * للبحث والتصفية والتقسيم (Pagination) في قائمة المطالبات المرفوضة
 */

import {
  IsString,
  IsOptional,
  IsEnum,
  IsDateString,
  IsNumber,
  Min,
} from 'class-validator';
import { Type } from 'class-transformer';

/**
 * حالات المطالبة المرفوضة
 * Rejected claim status values
 */
export enum RejectedClaimStatus {
  /** قيد الانتظار - لم يتم تحليلها بعد */
  PENDING = 'pending',
  /** تم التحليل - تم تحديد سبب الرفض */
  ANALYZED = 'analyzed',
  /** تم الاعتراض - تم توليد خطاب اعتراض */
  APPEALED = 'appealed',
  /** تم الحل - تم حل المشكلة */
  RESOLVED = 'resolved',
}

export class RejectedClaimsQueryDto {
  /**
   * معرف شركة التأمين (Insurer ID) - اختياري
   * تصفية حسب شركة التأمين المحددة
   * @example "ins-123e4567-e89b-12d3"
   */
  @IsString()
  @IsOptional()
  insurerId?: string;

  /**
   * حالة المطالبة (Status) - اختياري
   * تصفية حسب الحالة: pending, analyzed, appealed, resolved
   * @example "analyzed"
   */
  @IsEnum(RejectedClaimStatus, { message: 'الحالة يجب أن تكون واحدة من: pending, analyzed, appealed, resolved' })
  @IsOptional()
  status?: RejectedClaimStatus;

  /**
   * تاريخ البدء (From Date) - اختياري
   * تصفية المطالبات من تاريخ محدد (ISO 8601)
   * @example "2025-01-01"
   */
  @IsDateString({}, { message: 'تاريخ البدء يجب أن يكون بصيغة ISO 8601' })
  @IsOptional()
  fromDate?: string;

  /**
   * تاريخ الانتهاء (To Date) - اختياري
   * تصفية المطالبات حتى تاريخ محدد (ISO 8601)
   * @example "2025-03-31"
   */
  @IsDateString({}, { message: 'تاريخ الانتهاء يجب أن يكون بصيغة ISO 8601' })
  @IsOptional()
  toDate?: string;

  /**
   * نص البحث (Search) - اختياري
   * البحث في رقم المطالبة، اسم المريض، أو سبب الرفض
   * @example "CLM-2025-001"
   */
  @IsString()
  @IsOptional()
  search?: string;

  /**
   * رقم الصفحة (Page) - اختياري، افتراضي: 1
   * @example 1
   */
  @IsNumber({}, { message: 'رقم الصفحة يجب أن يكون رقمًا' })
  @Min(1, { message: 'رقم الصفحة يجب أن يكون 1 على الأقل' })
  @IsOptional()
  @Type(() => Number)
  page?: number = 1;

  /**
   * عدد العناصر في الصفحة (Limit) - اختياري، افتراضي: 20
   * @example 20
   */
  @IsNumber({}, { message: 'الحد يجب أن يكون رقمًا' })
  @Min(1, { message: 'الحد يجب أن يكون 1 على الأقل' })
  @IsOptional()
  @Type(() => Number)
  limit?: number = 20;
}
