/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف insurers.module.ts — وحدة إدارة شركات التأمين
 * Insurers Management Module
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * إدارة شركات التأمين وقواعدها:
 *   • بيانات شركة التأمين (CR Number, API endpoints)
 *   • قواعد التغطية (Coverage Rules)
 *   • أنواع البوليصات المدعومة
 *   • إعدادات الربط (Portal URLs, API Keys)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Module } from '@nestjs/common';
import { InsurersService } from './services/insurers.service';

@Module({
  imports: [],
  controllers: [],
  providers: [InsurersService],
  exports: [InsurersService],
})
export class InsurersModule {}
