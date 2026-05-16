/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف auth.module.ts — وحدة المصادقة والتفويض
 * Authentication & Authorization Module
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * إدارة المصادقة والتفويض:
 *   • تسجيل الدخول / الخروج
 *   • إدارة رموز JWT
 *   • التحقق من الصلاحيات (RBAC)
 *   • إدارة الجلسات
 *   • التكامل مع هوية سعودية (مستقبلاً: Saudi National ID / Nafath)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Module } from '@nestjs/common';
import { AuthService } from './services/auth.service';

@Module({
  imports: [],
  controllers: [],
  providers: [AuthService],
  exports: [AuthService],
})
export class AuthModule {}
