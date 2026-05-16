/**
 * DTO: Submit Appeal
 * نموذج تقديم الاعتراض النهائي
 * 
 * يستخدم في نقطة النهاية POST /claims/rejected/:id/appeal/submit
 * لتقديم خطاب الاعتراض نهائيًا إلى شركة التأمين مع المستندات المرفقة
 */

import { IsArray, IsString, ArrayMinSize } from 'class-validator';

export class SubmitAppealDto {
  /**
   * معرفات المستندات المرفقة (Submitted Documents)
   * قائمة بمعرفات المستندات التي سترفق مع الاعتراض
   * @example ["doc-001", "doc-002", "doc-003"]
   */
  @IsArray({ message: 'المستندات المقدمة يجب أن تكون مصفوفة' })
  @IsString({ each: true, message: 'كل معرف مستند يجب أن يكون نصًا' })
  @ArrayMinSize(1, { message: 'يجب تقديم مستند واحد على الأقل' })
  submittedDocuments: string[];
}
