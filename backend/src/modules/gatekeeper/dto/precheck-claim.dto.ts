/**
 * DTO: Precheck Single Claim
 * نموذج فحص مطالبة واحدة قبل الرفع
 * 
 * يستخدم في نقطة النهاية POST /claims/precheck
 * للتحقق من جاهزية المطالبة وتحديد الأخطاء والتحذيرات قبل التقديم
 */

import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsEnum,
  IsArray,
  ArrayMinSize,
  IsOptional,
  Min,
  Max,
} from 'class-validator';

/**
 * جنس المريض
 * Patient gender
 */
export enum PatientGender {
  MALE = 'male',
  FEMALE = 'female',
}

export class PrecheckClaimDto {
  /**
   * معرف شركة التأمين (Insurer ID)
   * شركة التأمين التي سيتم التقديم إليها
   * @example "ins-bupa-sa"
   */
  @IsString()
  @IsNotEmpty({ message: 'معرف شركة التأمين مطلوب' })
  insurerId: string;

  /**
   * عمر المريض (Patient Age)
   * @example 35
   */
  @IsNumber({}, { message: 'عمر المريض يجب أن يكون رقمًا' })
  @Min(0, { message: 'عمر المريض لا يمكن أن يكون سالبًا' })
  @Max(150, { message: 'عمر المريض غير منطقي' })
  patientAge: number;

  /**
   * جنس المريض (Patient Gender)
   * @example "male"
   */
  @IsEnum(PatientGender, { message: 'الجنس يجب أن يكون male أو female' })
  patientGender: PatientGender;

  /**
   * أكواد CDT (Current Dental Terminology)
   * أكواد الإجراءات المقدمة
   * @example ["D0120", "D0220", "D1351"]
   */
  @IsArray({ message: 'أكواد CDT يجب أن تكون مصفوفة' })
  @IsString({ each: true, message: 'كل كود CDT يجب أن يكون نصًا' })
  @ArrayMinSize(1, { message: 'يجب توفير كود CDT واحد على الأقل' })
  cdtCodes: string[];

  /**
   * أكواد ICD (International Classification of Diseases)
   * أكواد التشخيص
   * @example ["K02.9", "K05.1"]
   */
  @IsArray({ message: 'أكواد ICD يجب أن تكون مصفوفة' })
  @IsString({ each: true, message: 'كل كود ICD يجب أن يكون نصًا' })
  @ArrayMinSize(1, { message: 'يجب توفير كود ICD واحد على الأقل' })
  icdCodes: string[];

  /**
   * أكواد NPHIES - اختياري
 * أكواد الترميز الوطنية السعودية
   * @example ["91234"]
   */
  @IsArray({ message: 'أكواد NPHIES يجب أن تكون مصفوفة' })
  @IsString({ each: true, message: 'كل كود NPHIES يجب أن يكون نصًا' })
  @IsOptional()
  nphiesCodes?: string[];

  /**
   * المبلغ المقترح (Proposed Amount)
   * المبلغ الإجمالي للمطالبة بالريال السعودي
   * @example 850.00
   */
  @IsNumber({}, { message: 'المبلغ المقترح يجب أن يكون رقمًا' })
  @Min(0, { message: 'المبلغ لا يمكن أن يكون سالبًا' })
  proposedAmount: number;

  /**
   * المستندات المرفقة (Attached Documents)
   * قائمة بمعرفات المستندات المراد إرفاقها بالمطالبة
   * @example ["doc-panoramic-001", "doc-treatment-plan-002"]
   */
  @IsArray({ message: 'المستندات المرفقة يجب أن تكون مصفوفة' })
  @IsString({ each: true, message: 'كل معرف مستند يجب أن يكون نصًا' })
  attachedDocuments: string[];

  /**
   * تخصص الطبيب (Doctor Specialty) - اختياري
   * تخصص الطبيب المعالج
   * @example "تقويم الأسنان"
   */
  @IsString()
  @IsOptional()
  doctorSpecialty?: string;
}
