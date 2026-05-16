/**
 * DTO: Update Appeal
 * نموذج تحديث خطاب الاعتراض
 * 
 * يستخدم في نقطة النهاية PUT /claims/rejected/:id/appeal
 * للسماح للمستخدم بتحرير نص خطاب الاعتراض المولد
 */

import { IsString, IsOptional } from 'class-validator';

export class UpdateAppealDto {
  /**
   * نص خطاب الاعتراض (Letter Text) - اختياري
   * النص الكامل لخطاب الاعتراض بعد التعديل
   * @example "تحية طيبة... بناءً على المادة X نلتمس إعادة النظر..."
   */
  @IsString()
  @IsOptional()
  letterText?: string;

  /**
   * ملاحظات مخصصة (Custom Notes) - اختياري
   * ملاحظات إضافية يمكن تحديثها
   * @example "تمت إضافة مرجع قانوني إضافي"
   */
  @IsString()
  @IsOptional()
  customNotes?: string;
}
