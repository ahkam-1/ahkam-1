/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف clinics.module.ts — وحدة إدارة العيادات
 * Clinics Management Module
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * إدارة بيانات العيادات والمنشآت الصحية:
 *   • بيانات العيادة (اسم، رخصة، عنوان)
 *   • المستخدمين المرتبطين بالعيادة
 *   • إعدادات الربط مع شركات التأمين
 *   • إعدادات المنصة لكل عيادة
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Module } from '@nestjs/common';
import { ClinicsService } from './services/clinics.service';

@Module({
  imports: [],
  controllers: [],
  providers: [ClinicsService],
  exports: [ClinicsService],
})
export class ClinicsModule {}
