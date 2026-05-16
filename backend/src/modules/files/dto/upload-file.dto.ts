/**
 * DTO: Upload Single File
 * نموذج رفع ملف واحد
 * 
 * يستخدم في نقطة النهاية POST /files/upload
 * لرفع ملف مفرد مرتبط بمطالبة محددة
 */

import { IsString, IsNotEmpty, IsOptional, IsEnum } from 'class-validator';

/**
 * نوع الملف المرفوع
 * Uploaded file type classification
 */
export enum FileType {
  /** مستند المطالبة الرئيسي */
  CLAIM_DOCUMENT = 'claim_document',
  /** مستند مساعد (داعم) */
  SUPPORTING_DOC = 'supporting_doc',
  /** مستند اعتراض */
  APPEAL_DOC = 'appeal_doc',
}

export class UploadFileDto {
  /**
   * معرف المطالبة (Claim ID)
   * المطالبة التي ينتمي إليها الملف
   * @example "clm-123e4567-e89b-12d3"
   */
  @IsString()
  @IsNotEmpty({ message: 'معرف المطالبة مطلوب' })
  claimId: string;

  /**
   * نوع الملف (File Type) - اختياري
   * تصنيف الملف حسب نوعه الوظيفي
   * @example "claim_document"
   */
  @IsEnum(FileType, { message: 'نوع الملف يجب أن يكون أحد: claim_document, supporting_doc, appeal_doc' })
  @IsOptional()
  fileType?: FileType;
}
