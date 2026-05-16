/**
 * DTO: Precheck Bulk Claims
 * نموذج فحص مجموعة مطالبات دفعة واحدة
 * 
 * يستخدم في نقطة النهاية POST /claims/precheck/bulk
 * للتحقق من جاهزية مجموعة مطالبات في عملية واحدة
 */

import { IsArray, ArrayMinSize, ValidateNested } from 'class-validator';
import { Type } from 'class-transformer';
import { PrecheckClaimDto } from './precheck-claim.dto';

export class PrecheckBulkDto {
  /**
   * قائمة المطالبات المراد فحصها
   * مجموعة من مطالبات يتم فحصها جميعًا في دفعة واحدة
   */
  @IsArray({ message: 'المطالبات يجب أن تكون مصفوفة' })
  @ArrayMinSize(1, { message: 'يجب توفير مطالبة واحدة على الأقل' })
  @ArrayMinSize(1, { message: 'الحد الأقصى 100 مطالبة في الدفعة الواحدة' })
  @ValidateNested({ each: true, message: 'كل مطالبة يجب أن تكون صالحة' })
  @Type(() => PrecheckClaimDto)
  claims: PrecheckClaimDto[];
}
