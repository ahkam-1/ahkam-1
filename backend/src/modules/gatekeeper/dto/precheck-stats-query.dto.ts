/**
 * DTO: Precheck Stats Query
 * نموذج استعلام إحصائيات الفحص المسبق
 * 
 * يستخدم في نقطة النهاية GET /claims/precheck/stats
 * لجلب إحصائيات الفحوصات للعيادة خلال فترة محددة
 */

import { IsDateString, IsOptional, IsString } from 'class-validator';

export class PrecheckStatsQueryDto {
  /**
   * تاريخ البدء (From Date) - اختياري
   * تاريخ بدء الفترة (ISO 8601)
   * @example "2025-01-01"
   */
  @IsDateString({}, { message: 'تاريخ البدء يجب أن يكون بصيغة ISO 8601' })
  @IsOptional()
  fromDate?: string;

  /**
   * تاريخ الانتهاء (To Date) - اختياري
   * تاريخ انتهاء الفترة (ISO 8601)
   * @example "2025-03-31"
   */
  @IsDateString({}, { message: 'تاريخ الانتهاء يجب أن يكون بصيغة ISO 8601' })
  @IsOptional()
  toDate?: string;

  /**
   * معرف شركة التأمين (Insurer ID) - اختياري
   * تصفية الإحصائيات حسب شركة تأمين محددة
   * @example "ins-bupa-sa"
   */
  @IsString()
  @IsOptional()
  insurerId?: string;
}
