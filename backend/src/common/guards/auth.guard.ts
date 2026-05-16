/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف auth.guard.ts — حارس المصادقة والتفويض
 * Authentication & Authorization Guard
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * Guard أساسي للمصادقة باستخدام JWT
 * TODO: ربط بـ AuthService + تفعيل RBAC (Role-Based Access Control)
 *
 * الأدوار المدعومة:
 *   • SUPER_ADMIN — مدير المنصة (فريق AHKAM)
 *   • CLINIC_ADMIN — مدير العيادة
 *   • BILLING_STAFF — موظف الفوترة
 *   • DOCTOR — الطبيب
 *   • VIEWER — صلاحية قراءة فقط
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
  ForbiddenException,
} from '@nestjs/common';
import { Request } from 'express';

/**
 * أدوار المستخدمين في النظام
 */
export type UserRole =
  | 'SUPER_ADMIN'
  | 'CLINIC_ADMIN'
  | 'BILLING_STAFF'
  | 'DOCTOR'
  | 'VIEWER';

/**
 * معلومات المستخدم المستخرجة من JWT
 * تُضاف إلى Request بعد التحقق
 */
export interface IUserPayload {
  /** معرف المستخدم (UUID) */
  sub: string;
  /** البريد الإلكتروني */
  email: string;
  /** الاسم الكامل */
  fullName: string;
  /** دور المستخدم */
  role: UserRole;
  /** معرف العيادة */
  clinicId: string;
  /** اسم العيادة */
  clinicName: string;
  /** الأذونات الإضافية */
  permissions: string[];
  /** تاريخ إصدار الرمز */
  iat: number;
  /** تاريخ انتهاء الرمز */
  exp: number;
}

/**
 * واجهة Request موسعة — تحتوي على بيانات المستخدم
 */
export interface IAuthenticatedRequest extends Request {
  user: IUserPayload;
}

/**
 * الحد الأدنى من الأدوار المطلوبة
 */
type RoleRequirement = UserRole | UserRole[];

/**
 * Metadata Key لتخزين متطلبات الأدوار
 */
export const ROLES_METADATA_KEY = 'roles';

/**
 * AuthGuard — يتحقق من:
 * 1. وجود رمز JWT صالح في Header
 * 2. صلاحيات المستخدم (Roles)
 * 3. صلاحية الوصول للموارد (Ownership)
 */
@Injectable()
export class AuthGuard implements CanActivate {
  /**
   * التحقق مما إذا كان المستخدم مصرحاً بالوصول
   */
  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<IAuthenticatedRequest>();

    // ── استخراج رمز JWT من Header ────────────────────
    const authHeader = request.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('يرجى تسجيل الدخول — لم يُعثر على رمز المصادقة');
    }

    const token = authHeader.substring(7); // إزالة "Bearer " من البداية

    // ── التحقق من صحة الرمز ────────────────────────────
    // TODO: استبدال هذا بالتحقق الحقيقي عبر AuthService.verifyToken()
    const isValidToken = this.validateTokenMock(token);

    if (!isValidToken) {
      throw new UnauthorizedException('رمز المصادقة غير صالح أو منتهي الصلاحية');
    }

    // ── استخراج بيانات المستخدم ────────────────────────
    // TODO: استبدال هذا بـ AuthService.decodeToken()
    const userPayload = this.decodeTokenMock(token);
    request.user = userPayload;

    // ── التحقق من الأدوار (Roles) ──────────────────────
    const requiredRoles = Reflect.getMetadata(
      ROLES_METADATA_KEY,
      context.getHandler(),
    ) as RoleRequirement | undefined;

    if (requiredRoles) {
      const rolesArray = Array.isArray(requiredRoles) ? requiredRoles : [requiredRoles];
      const hasRole = rolesArray.includes(userPayload.role);

      if (!hasRole) {
        throw new ForbiddenException(
          `صلاحية مرفوضة — الدور المطلوب: ${rolesArray.join(' أو ')}`,
        );
      }
    }

    // ── التحقق من الملكية (Ownership) ──────────────────
    // TODO: التحقق من أن المستخدم يملك حق الوصول لموارد العيادة
    // if (request.params.clinicId && request.params.clinicId !== userPayload.clinicId) {
    //   throw new ForbiddenException('ليس لديك صلاحية الوصول لموارد هذه العيادة');
    // }

    return true;
  }

  // ─── دوال مؤقتة للـ Mock — ستُحذف بعد ربط AuthService ───

  private validateTokenMock(_token: string): boolean {
    // TODO: استبدال بالتحقق الحقيقي
    return _token.length > 10;
  }

  private decodeTokenMock(_token: string): IUserPayload {
    // TODO: استبدال بفك التشفير الحقيقي
    return {
      sub: 'mock-user-id',
      email: 'user@example.com',
      fullName: 'مستخدم تجريبي',
      role: 'CLINIC_ADMIN',
      clinicId: 'mock-clinic-id',
      clinicName: 'عيادة تجريبية',
      permissions: ['claims:read', 'claims:write', 'appeals:read'],
      iat: Date.now() / 1000,
      exp: Date.now() / 1000 + 3600,
    };
  }
}
