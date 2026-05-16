/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف root-cause.module.ts — وحدة تحليل أسباب الرفض
 * Root Cause Analysis Module
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * تحليل أسباب رفض المطالبات الطبية باستخدام AI:
 *   • استخراج سبب الرفض من نص قرار شركة التأمين
 *   • مطابقة السبب مع قاعدة بيانات الأسباب المعروفة
 *   • تصنيف شدة سبب الرفض (قابل للاستئناف أم لا)
 *   • اقتراح خطوات التصحيح
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Module } from '@nestjs/common';
import { RootCauseController } from './controllers/root-cause.controller';
import { RootCauseService } from './services/root-cause.service';

@Module({
  imports: [],
  controllers: [RootCauseController],
  providers: [RootCauseService],
  exports: [RootCauseService], // مُصدّر لاستخدامه في AppealModule و GatekeeperModule
})
export class RootCauseModule {}
