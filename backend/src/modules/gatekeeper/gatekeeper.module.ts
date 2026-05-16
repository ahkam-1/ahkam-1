/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف gatekeeper.module.ts — وحدة التحقق من صحة التقديم
 * Gatekeeper Module (Pre-Submission Validation)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * التحقق المسبق من جاهزية المطالبة قبل التقديم:
 *   • التحقق من اكتمال المستندات المطلوبة
 *   • التحقق من صحة التكويد الطبي (ICD-10, CPT)
 *   • التحقق من توافق المطالبة مع بوليصة التأمين
 *   • كشف المطالبات المكررة
 *   • التحقق من المواعيد النهائية
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Module } from '@nestjs/common';
import { GatekeeperController } from './controllers/gatekeeper.controller';
import { GatekeeperService } from './services/gatekeeper.service';

@Module({
  imports: [],
  controllers: [GatekeeperController],
  providers: [GatekeeperService],
  exports: [GatekeeperService],
})
export class GatekeeperModule {}
