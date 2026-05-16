/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف appeal.module.ts — وحدة إعداد طلبات الاستئناف
 * Appeal Preparation Module
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * إدارة عمليات الاستئناف (Appeal) للمطالبات المرفوضة:
 *   • توليد خطاب استئناف احترافي
   *   • جمع المستندات الداعمة المطلوبة
 *   • تتبع حالة الاستئناف
 *   • إشعارات المواعيد النهائية
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Module } from '@nestjs/common';
import { AppealController } from './controllers/appeal.controller';
import { AppealService } from './services/appeal.service';

@Module({
  imports: [],
  controllers: [AppealController],
  providers: [AppealService],
  exports: [AppealService],
})
export class AppealModule {}
