/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف main.ts — نقطة دخول تطبيق Backend لنظام أحكم AHKAM
 * AHKAM — نظام الامتثال الذكي للمطالبات الطبية
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * يقوم بتهيئة NestJS application مع:
 *   • ValidationPipe عالمي للتحقق من DTOs
 *   • Swagger UI للتوثيق التفاعلي
 *   • CORS للسماح بالاتصال من الواجهة الأمامية
 *   • Prefix عام لجميع الـ Endpoints
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { NestFactory } from '@nestjs/core';
import { ValidationPipe, VersioningType } from '@nestjs/common';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';
import { AppModule } from './app.module';

// ─── Constants ──────────────────────────────────────
const APP_NAME = "AHKAM — أحكم";

async function bootstrap(): Promise<void> {
  // ── إنشاء تطبيق NestJS ─────────────────────────────
  const app = await NestFactory.create(AppModule, {
    // TODO: ربط Logger Service سيادي (STC Cloud Logging أو بديل)
    logger: ['log', 'error', 'warn', 'debug', 'verbose'],
  });

  // ── Global Prefix ────────────────────────────────────
  app.setGlobalPrefix('api/v1');

  // ── API Versioning ───────────────────────────────────
  app.enableVersioning({
    type: VersioningType.URI,
    defaultVersion: '1',
  });

  // ── CORS Setup ───────────────────────────────────────
  app.enableCors({
    origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
    credentials: true,
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
    allowedHeaders: ['Content-Type', 'Authorization', 'X-Request-ID'],
  });

  // ── Global Validation Pipe ───────────────────────────
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,           // تجاهل الحقول غير المعلنة في DTO
      forbidNonWhitelisted: true, // رفض الحقول غير المعروفة
      transform: true,            // تحويل الأنواع تلقائياً
      transformOptions: {
        enableImplicitConversion: true,
      },
    }),
  );

  // ── Swagger OpenAPI Docs ─────────────────────────────
  const swaggerConfig = new DocumentBuilder()
    .setTitle('AHKAM — نظام الامتثال الذكي للمطالبات الطبية')
    .setDescription('منصة سيادية لتحليل الرفض ومنع الأخطاء قبل الرفع')
    .setVersion('1.0.0')
    .addBearerAuth(
      {
        type: 'http',
        scheme: 'bearer',
        bearerFormat: 'JWT',
        description: 'أدخل رمز JWT هنا',
      },
      'JWT-auth', // security name
    )
    .addTag('Claims', 'إدارة المطالبات الطبية')
    .addTag('RootCause', 'تحليل أسباب الرفض')
    .addTag('Appeal', 'إعداد طلبات الاستئناف')
    .addTag('Gatekeeper', 'التحقق من صحة التقديم')
    .addTag('Auth', 'المصادقة والتفويض')
    .build();

  const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig);
  SwaggerModule.setup('api/docs', app, swaggerDocument, {
    customSiteTitle: `${APP_NAME} - API Documentation`,
    customCss: '.swagger-ui .topbar { display: none }',
    swaggerOptions: {
      persistAuthorization: true,
      docExpansion: 'list',
    },
  });

  // ── Start Server ─────────────────────────────────────
  const port = process.env.PORT ? parseInt(process.env.PORT, 10) : 4000;
  await app.listen(port, '0.0.0.0');

  console.log(`🚀 أحكم AHKAM Backend يعمل على: http://localhost:${port}/api/v1`);
  console.log(`📚 Swagger Docs: 