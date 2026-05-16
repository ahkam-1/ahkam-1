/**
 * @CurrentUser() Decorator
 * معرف المستخدم الحالي
 * 
 * يستخرج معلومات المستخدم الحالي من كائن الطلب (Request)
 * بعد التحقق من صحة JWT Token.
 * 
 * الاستخدام:
 * @CurrentUser() user: User
 * 
 * @example
 * async someMethod(@CurrentUser() user: User) {
 *   console.log(user.id);     // معرف المستخدم
 *   console.log(user.clinicId); // معرف العيادة
 * }
 */

import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { User } from '../interfaces/api-responses.interface';

/**
 * ديكوريستور لاستخراج المستخدم الحالي من Request
 * Extracts the current authenticated user from the request object
 */
export const CurrentUser = createParamDecorator(
  (data: keyof User | undefined, ctx: ExecutionContext): User => {
    // ── Extract Request Object ────────────────────────────────────────
    const request = ctx.switchToHttp().getRequest();

    // ── Get User from JWT Payload ─────────────────────────────────────
    // المستخدم يتم حقنه بواسطة JwtAuthGuard في مرحلة Middleware
    const user = request.user as User;

    // ── Handle Missing User ───────────────────────────────────────────
    if (!user) {
      // يفترض أن JwtAuthGuard قد تعامل مع هذا الموقف مسبقًا
      // لكن كإجراء وقائي نُرجع قيمة فارغة
      return null as unknown as User;
    }

    // ── Return Specific Field or Full User ────────────────────────────
    // إذا تم تمرير اسم حقل محدد، نُرجع قيمته فقط
    if (data) {
      return user[data] as unknown as User;
    }

    // إرجاع كامل كائن المستخدم
    return user;
  },
);
