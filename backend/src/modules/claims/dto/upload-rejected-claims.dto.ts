/**
 * DTO: Upload Rejected Claims
 * نموذج رفع ملفات المطالبات المرفوضة
 * 
 * يستخدم في نقطة النهاية POST /claims/rejected/upload
 * لرفع ملفات EOB/ERA المرفوضة من شركة التأمين
 */

import { IsString, IsNotEmpty, IsOptional } from 'class-validator';

export class UploadRejectedClaimsDto {
  /**
   * معرف شركة التأمين (Insurer ID)
   * معرف شركة التأمين التي رفضت المطالبات
   * @example "ins-123e4567-e89b-12d3"
   */
  @IsString()
  @IsNotEmpty({ message: 'معرف شركة التأمين مطلوب' })
  insurerId: string;

  /**
   * اسم الدفعة (Batch Name) - اختياري
   * اسم يُمكِّن المستخدم من التعرف على مجموعة المطالبات المرفوعة
   * @example "دفعة مارس 2025 - بوبا"
   */
  @IsString()
  @IsOptional()
  batchName?: string;

  /**
   * ملاحظات إضافية - اختياري
   * أي ملاحظات يرغب المستخدم في إرفاقها مع الدفعة
   * @example "مطالبات شهر فبراير تحتاج مراجعة عاجلة"
   */
  @IsString()
  @IsOptional()
  notes?: string;
}
