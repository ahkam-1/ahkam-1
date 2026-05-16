/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف app.config.ts — الإعدادات العامة للتطبيق
 * Application Global Configuration
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * يجمع جميع الإعدادات البيئية العامة:
 *   • بيئة التشغيل (NODE_ENV)
 *   • المنفذ (PORT)
 *   • إعدادات الأمان
 *   • إعدادات Rate Limiting
 *   • إعدادات JWT
 *   • إعدادات AI/LLM (مستقبلاً)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { registerAs } from '@nestjs/config';

/**
 * أنواع بيئات التشغيل
 */
export type NodeEnv = 'development' | 'staging' | 'production' | 'test';

/**
 * واجهة الإعدادات العامة
 */
export interface AppConfiguration {
  /** بيئة التشغيل */
  nodeEnv: NodeEnv;
  /** منفذ الاستماع */
  port: number;
  /** اسم التطبيق */
  appName: string;
  /** رقم الإصدار */
  version: string;
  /** مفتاح تشفير الجلسات (من Secrets) */
  sessionSecret: string;
  /** إعدادات JWT */
  jwt: {
    secret: string;
    expiresIn: string;
    refreshSecret: string;
    refreshExpiresIn: string;
  };
  /** إعدادات Rate Limiting */
  rateLimit: {
    windowMs: number;
    maxRequests: number;
  };
  /** إعدادات CORS */
  cors: {
    origin: string;
    credentials: boolean;
  };
  /** إعدادات AI/LLM (مستقبلاً) */
  ai: {
    /** مزود خدمة AI — للسيادة يمكن استخدام نموذج محلي */
    provider: 'openai' | 'local' | 'stc-ai';
    /** مفتاح API (من Secrets) */
    apiKey: string | null;
    /** نموذج اللغة الافتراضي */
    model: string;
    /** الحد الأقصى لل tokens في الرد */
    maxTokens: number;
    /** درجة الحرارة (Creativity) */
    temperature: number;
  };
  /** إعدادات التدقيق (Audit) */
  audit: {
    /** تفعيل تتبع العمليات */
    enabled: boolean;
    /** الاحتفاظ بالسجلات (بالأيام) */
    retentionDays: number;
  };
}

/**
 * مفتاح التسجيل في NestJS Config
 */
export const APP_CONFIG_KEY = 'app';

/**
 * الإعدادات العامة — مُسجلة في NestJS ConfigService
 */
export const appConfig = registerAs(
  APP_CONFIG_KEY,
  (): AppConfiguration => ({
    // ── Environment ────────────────────────────────────
    nodeEnv: (process.env.NODE_ENV as NodeEnv) ?? 'development',

    // ── Server ─────────────────────────────────────────
    port: process.env.PORT ? parseInt(process.env.PORT, 10) : 4000,
    appName: process.env.APP_NAME ?? 'AHKAM — أحكم',
    version: process.env.APP_VERSION ?? '1.0.0',

    // ── Security ───────────────────────────────────────
    sessionSecret: process.env.SESSION_SECRET ?? 'dev-secret-change-in-production',

    // ── JWT ────────────────────────────────────────────
    jwt: {
      secret: process.env.JWT_SECRET ?? 'dev-jwt-secret-change-immediately',
      expiresIn: process.env.JWT_EXPIRES_IN ?? '1h',
      refreshSecret: process.env.JWT_REFRESH_SECRET ?? 'dev-refresh-secret',
      refreshExpiresIn: process.env.JWT_REFRESH_EXPIRES_IN ?? '7d',
    },

    // ── Rate Limiting ──────────────────────────────────
    rateLimit: {
      windowMs: process.env.RATE_LIMIT_WINDOW_MS
        ? parseInt(process.env.RATE_LIMIT_WINDOW_MS, 10)
        : 60000, // 1 دقيقة
      maxRequests: process.env.RATE_LIMIT_MAX
        ? parseInt(process.env.RATE_LIMIT_MAX, 10)
        : 100, // 100 طلب/دقيقة
    },

    // ── CORS ───────────────────────────────────────────
    cors: {
      origin: process.env.FRONTEND_URL ?? 'http://localhost:3000',
      credentials: true,
    },

    // ── AI / LLM Settings ──────────────────────────────
    ai: {
      provider: (process.env.AI_PROVIDER as AppConfiguration['ai']['provider']) ?? 'local',
      apiKey: process.env.AI_API_KEY ?? null,
      model: process.env.AI_MODEL ?? 'gpt-4',
      maxTokens: process.env.AI_MAX_TOKENS ? parseInt(process.env.AI_MAX_TOKENS, 10) : 2048,
      temperature: process.env.AI_TEMPERATURE ? parseFloat(process.env.AI_TEMPERATURE) : 0.3,
    },

    // ── Audit Trail ────────────────────────────────────
    audit: {
      enabled: process.env.AUDIT_ENABLED !== 'false',
      retentionDays: process.env.AUDIT_RETENTION_DAYS
        ? parseInt(process.env.AUDIT_RETENTION_DAYS, 10)
        : 2555, // 7 سنوات (متطلب قانوني سعودي)
    },
  }),
);
