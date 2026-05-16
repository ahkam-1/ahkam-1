/**
 * DTO: Upload Batch Files
 * نموذج رفع مجموعة ملفات
 * 
 * يستخدم في نقطة النهاية POST /files/upload/batch
 * لرفع مجموعة ملفات دفعة واحدة مرتبطة بمطالبة محددة
 */

import { IsString, IsNotEmpty } from 'class-validator';

export class UploadBatchDto {
  /**
   * معرف المطالبة (Claim ID)
   * المطالبة التي ستُرفق بها جميع الملفات في هذه الدفعة
   * @example "clm-123e4567-e89b-12d3"
   */
  @IsString()
  @IsNotEmpty({ message: 'معرف المطالبة مطلوب' })
  claimId: string;
}
