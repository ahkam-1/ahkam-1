/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف http-exception.filter.ts — فلتر استثناءات HTTP
 * HTTP Exception Filter
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * يعالج جميع الاستثناءات ويحولها إلى استجابة JSON موحدة
 * يدعم:
 *   • HttpException (الاستثناءات القياسية من NestJS)
 *   • ValidationError (أخطاء التحقق من البيانات)
 *   • الاستثناءات غير المتوقعة (Internal Server Error)
 *   • Audit Trail للأخطاء الحرجة
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';

/**
 * هيكل استجابة الخطأ الموحدة
 */
export interface ErrorResponse {
  /** الحالة: خطأ */
  status: 'error';
  /** كود HTTP */
  statusCode: number;
  /** رسالة الخطأ */
  message: string;
  /** تفاصيل إضافية (لأخطاء التحقق) */
  details?: unknown;
  /** الطابع الزمني */
  timestamp: string;
  /** مسار الطلب */
  path: string;
  /** معرف الطلب — للتتبع */
  requestId: string;
}

/**
 * فلتر الاستثناءات العام
 * @Catch() بدون معامل = ي catching جميع الاستثناءات
 */
@Catch()
export class GlobalHttpExceptionFilter implements ExceptionFilter {
  /** Logger مدمج من NestJS — سيتم استبداله بـ ILoggerService لاحقاً */
  private readonly logger = new Logger(GlobalHttpExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    // ── تحديد كود HTTP ────────────────────────────────
    let statusCode: number;

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
    } else {
      statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    }

    // ── استخراج الرسالة ───────────────────────────────
    let message: string;
    let details: unknown;

    if (exception instanceof HttpException) {
      const exceptionResponse = exception.getResponse();

      if (typeof exceptionResponse === 'string') {
        message = exceptionResponse;
      } else {
        // ValidationPipe يرجع كائن { message: [...], error: "...", statusCode: ... }
        const responseObj = exceptionResponse as Record<string, unknown>;
        message = (responseObj.message as string) ?? 'حدث خطأ';
        details = responseObj.message; // في حالة ValidationError يكون مصفوفة
      }
    } else if (exception instanceof Error) {
      message = exception.message;
    } else {
      message = 'حدث خطأ غير متوقع في النظام';
    }

    // ── إنشاء استجابة الخطأ ───────────────────────────
    const errorResponse: ErrorResponse = {
      status: 'error',
      statusCode,
      message,
      ...(details ? { details } : {}),
      timestamp: new Date().toISOString(),
      path: request.url,
      requestId: (request.headers['x-request-id'] as string) ?? 'unknown',
    };

    // ── تسجيل الخطأ ───────────────────────────────────
    if (statusCode >= 500) {
      // أخطاء الخادم — تسجيل كـ Error مع Stack Trace
      this.logger.error(
        `❌ خطأ داخلي [${statusCode}] ${request.method} ${request.url} — ${message}`,
        exception instanceof Error ? exception.stack : undefined,
        {
          requestId: errorResponse.requestId,
          userId: (request as unknown as Record<string, string>).userId,
        },
      );

      // TODO: تسجيل في Audit Trail (ACTION=SYSTEM_ERROR)
      // TODO: إرسال إشعار لـ Ops في حالات الحرجة (statusCode >= 500)
    } else if (statusCode === 400 || statusCode === 422) {
      // أخطاء العميل — تسجيل كـ Warn
      this.logger.warn(
        `⚠️ طلب غير صالح [${statusCode}] ${request.method} ${request.url} — ${message}`,
        {
          requestId: errorResponse.requestId,
        },
      );
    }

    // ── إرسال الاستجابة ───────────────────────────────
    response.status(statusCode).json(errorResponse);
  }
}
