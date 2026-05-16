/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف app.module.ts — Module الجذر
 * Root App Module
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * يستورد جميع Modules ويُهيء:
 *   • ConfigModule — لقراءة متغيرات البيئة
 *   • TypeOrmModule — للاتصال بـ PostgreSQL
 *   • جميع الوحدات الوظيفية (Feature Modules)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';

// ── Modules الوظيفية ─────────────────────────────────
import { ClaimsModule } from './modules/claims/claims.module';
import { RootCauseModule } from './modules/root-cause/root-cause.module';
import { AppealModule } from './modules/appeal/appeal.module';
import { GatekeeperModule } from './modules/gatekeeper/gatekeeper.module';
import { ClinicsModule } from './modules/clinics/clinics.module';
import { InsurersModule } from './modules/insurers/insurers.module';
import { AuthModule } from './modules/auth/auth.module';
import { FilesModule } from './modules/files/files.module';

// ── Configurations ────────────────────────────────────
import { databaseConfig } from './config/database.config';
import { storageConfig } from './config/storage.config';
import { appConfig } from './config/app.config';

@Module({
  imports: [
    // ── Config Module ──────────────────────────────────
    ConfigModule.forRoot({
      isGlobal: true,          // متاح في جميع Modules
      cache: true,             // تخزين مؤقت للقيم
      load: [databaseConfig, storageConfig, appConfig],
      envFilePath: [
        `.env.${process.env.NODE_ENV ?? 'development'}`,
        '.env',
      ],
    }),

    // ── Database (TypeORM + PostgreSQL) ────────────────
    TypeOrmModule.forRootAsync({
      useFactory: () => ({
        type: 'postgres' as const,
        host: process.env.DB_HOST ?? 'localhost',
        port: process.env.DB_PORT ? parseInt(process.env.DB_PORT, 10) : 5432,
        username: process.env.DB_USER ?? 'ahkam_user',
        password: process.env.DB_PASSWORD ?? '',
        database: process.env.DB_NAME ?? 'ahkam_db',
        schema: process.env.DB_SCHEMA ?? 'public',
        ssl: process.env.DB_SSL === 'true' ? { rejectUnauthorized: false } : false,
        synchronize: process.env.NODE_ENV !== 'production',
        logging: process.env.DB_LOGGING === 'true',
        entities: [__dirname + '/**/*.entity{.ts,.js}'],
        migrations: [__dirname + '/../database/migrations/*{.ts,.js}'],
        migrationsRun: process.env.DB_MIGRATIONS_RUN === 'true',
      }),
    }),

    // ── Feature Modules ────────────────────────────────
    AuthModule,
    ClinicsModule,
    InsurersModule,
    ClaimsModule,
    RootCauseModule,
    AppealModule,
    GatekeeperModule,
    FilesModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
