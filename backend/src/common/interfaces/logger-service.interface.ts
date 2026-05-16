/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف logger-service.interface.ts — واجهة خدمة التسجيل
 * Logger Service Interface
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * طبقة تجريد (Abstraction) لخدمة التسجيل (Logging)
 * تتيح التبديل بين مقدمي الخدمة:
 *   • STC Cloud Logging (للإنتاج السيادي)
 *   • ELK Stack (ElasticSearch + Logstash + Kibana)
 *   • Winston (للتطوير المحلي)
 *   • JSON stdout (لـ Kubernetes)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/**
 * مستويات التسجيل المدعومة
 */
export type LogLevel = 'debug' | 'log' | 'info' | 'warn' | 'error' | 'fatal';

/**
 * السياق الإضافي لكل رسالة تسجيل
 * يُستخدم لربط السجلات ببعضها (Distributed Tracing)
 */
export interface LogContext {
  /** معرف الطلب (Request ID) — للتتبع */
  requestId?: string;
  /** معرف المستخدم */
  userId?: string;
  /** معرف العيادة/الجهة */
  clinicId?: string;
  /** اسم الوحدة (Module) */
  module?: string;
  /** إضافة أي حقل إضافي */
  [key: string]: unknown;
}

/**
 * واجهة خدمة التسجيل — Logger Service Interface
 */
export interface ILoggerService {
  // ── مستويات التسجيل الأساسية ──────────────────────

  /** تسجيل رسالة debug (للتطوير) */
  debug(message: string, context?: LogContext): void;

  /** تسجيل رسالة عادية */
  log(message: string, context?: LogContext): void;

  /** تسجيل رسالة معلومات */
  info(message: string, context?: LogContext): void;

  /** تسجيل تحذير */
  warn(message: string, context?: LogContext): void;

  /** تسجيل خطأ */
  error(message: string, trace?: string, context?: LogContext): void;

  /** تسجيل خطأ فادح */
  fatal(message: string, trace?: string, context?: LogContext): void;

  // ── تسجيل مع بيانات منظمة (Structured Logging) ────

  /**
   * تسجيل حدث ببيانات منظمة (JSON)
   * يُستخدم لأحداث الأعمال الهامة:
   *   • رفع مطالبة
   *   • تحليل سبب الرفض
   *   • إرسال استئناف
   */
  logEvent(
    eventName: string,
    data: Record<string, unknown>,
    level: LogLevel,
    context?: LogContext,
  ): void;
}

/**
 * رمز Token للحقن في NestJS DI
 */
export const LOGGER_SERVICE_TOKEN = Symbol('ILoggerService');
