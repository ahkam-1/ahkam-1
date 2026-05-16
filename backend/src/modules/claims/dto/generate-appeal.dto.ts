/**
 * DTO: Generate Appeal
 * نموذج توليد خطاب الاعتراض
 * 
 * يستخدم في نقطة النهاية POST /claims/rejected/:id/appeal
 * لتوليد خطاب اعتراض مخصص بناءً على القوالب المتاحة
 */

import { IsString, IsOptional, IsEnum, IsNotEmpty } from 'class-validator';

/**
 * لغة خطاب الاعتراض
 * Appeal letter language
 */
export enum AppealLanguage {
  /** العربية */
  AR = 'ar',
  /** الإنجليزية */
  EN = 'en',
}

export class GenerateAppealDto {
  /**
   * معرف القالب (Template ID) - اختياري
   * القالب المستخدم لتوليد خطاب الاعتراض
   * @example "template-001"
   */
  @IsString()
  @IsOptional()
  templateId?: string;

  /**
   * ملاحظات مخصصة (Custom Notes) - اختياري
   * ملاحظات إضافية يتضمنها خطاب الاعتراض
   * @example "يرجى مراجعة المرفقات الإضافية المرفقة مع هذا الاعتراض"
   */
  @IsString()
  @IsOptional()
  customNotes?: string;

  /**
   * لغة خطاب الاعتراض (Language) - اختياري، افتراضي: ar
   * @example "ar"
   */
  @IsEnum(AppealLanguage, { message: 'اللغة يجب أن تكون ar أو en' })
  @IsOptional()
  language?: AppealLanguage = AppealLanguage.AR;
}
