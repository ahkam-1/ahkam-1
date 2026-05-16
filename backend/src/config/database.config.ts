/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف database.config.ts — إعدادات الاتصال بـ PostgreSQL
 * Database Configuration (PostgreSQL)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * جميع القيم تُقرأ من متغيرات البيئة (Secrets)
 * لا يُسمح بتخزين بيانات الاعتماد مباشرة في الكود
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { registerAs } from '@nestjs/config';
import { TypeOrmModuleOptions } from '@nestjs/typeorm';

/**
 * مفتاح التسجيل في NestJS Config
 */
export const DATABASE_CONFIG_KEY = 'database';

/**
 * إعدادات TypeORM + PostgreSQL
 * تُستخدم في AppModule عبر TypeOrmModule.forRootAsync()
 */
export const databaseConfig = registerAs(
  DATABASE_CONFIG_KEY,
  (): TypeOrmModuleOptions => ({
    type: 'postgres',

    // ── بيانات الاتصال (من متغيرات البيئة) ──────────
    host: process.env.DB_HOST ?? 'localhost',
    port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
    username: process.env.DB_USER ?? 'ahkam_user',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_NAME ?? 'ahkam_db',

    // ── خيارات متقدمة ───────────────────────────────
    schema: process.env.DB_SCHEMA ?? 'public',

    // ── SSL (مطلوب في بيئة الإنتاج) ─────────────────
    ssl:
      process.env.DB_SSL === 'true'
        ? {
            rejectUnauthorized: process.env.DB_SSL_REJECT_UNAUTHORIZED !== 'false',
            // TODO: ca: process.env.DB_SSL_CA, لشهادات السيادة
          }
        : false,

    // ── TypeORM Settings ──────────────────────────────
    synchronize: process.env.NODE_ENV !== 'production', // ⚠️ false في الإنتاج
    logging: process.env.DB_LOGGING === 'true',

    // ── Connection Pool ───────────────────────────────
    extra: {
      max: process.env.DB_POOL_MAX ? parseInt(process.env.DB_POOL_MAX, 10) : 20,
      idleTimeoutMillis: 30000,
      connectionTimeoutMillis: 5000,
    },

    // ── Entities ──────────────────────────────────────
    // TODO: التسجيل التلقائي للكيانات من مجلد entities
    entities: [__dirname + '/../modules/*/entities/*.entity{.ts,.js}'],

    // ── Migrations ────────────────────────────────────
    migrations: [__dirname + '/../../database/migrations/*{.ts,.js}'],
    migrationsRun: process.env.DB_MIGRATIONS_RUN === 'true',
    migrationsTableName: 'migrations_history',
  }),
);
