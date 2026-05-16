/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف base-entity.interface.ts — الواجهة الأساسية للكيانات
 * Base Entity Interface
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * جميع الكيانات في النظام تورث هذه الواجهة لضمان:
 *   • توحيد حقول التعريف والتتبع
 *   • التوافق مع TypeORM
 *   • دعم Audit Trail
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/**
 * الواجهة الأساسية لجميع الكيانات في نظام أحكم AHKAM
 * تُستخدم مع TypeORM Entities ومع DTOs
 */
export interface IBaseEntity {
  /** المعرف الفريد (UUID) */
  readonly id: string;

  /** تاريخ الإنشاء — يُحدد تلقائياً */
  readonly createdAt: Date;

  /** تاريخ آخر تحديث — يُحدد تلقائياً */
  readonly updatedAt: Date;

  /** تاريخ الحذف الناعم (Soft Delete) — null إذا لم يُحذف */
  deletedAt: Date | null;
}

/**
 * نوع مساعد: كيان شامل حقول التدقيق (Audit Fields)
 * تُضاف لكل كيان يتطلب تتبع المستخدم
 */
export interface IAuditableEntity extends IBaseEntity {
  /** معرف المستخدم الذي أنشأ السجل */
  readonly createdBy: string;

  /** معرف المستخدم الذي عدّل السجل آخر مرة */
  updatedBy: string;
}

/**
 * نوع مساعد: نسخة مخففة من الكيان (للاستجابات)
 * تُستخدم في DTOs لإخفاء البيانات الحساسة
 */
export type EntityPreview = Pick<IBaseEntity, 'id' | 'createdAt' | 'updatedAt'>;
