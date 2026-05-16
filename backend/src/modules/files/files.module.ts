/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف files.module.ts — وحدة إدارة الملفات
 * Files Management Module
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * إدارة الملفات والمستندات:
 *   • رفع الملفات (Upload) — مع تحقق من نوع وحجم الملف
 *   • تحميل الملفات (Download) — عبر روابط موقعة مؤقتاً
 *   • حذف الملفات
 *   • إدارة النسخ والتنظيف
 *
 * يستخدم IStorageService (Abstraction) — يمكن التبديل بين:
 *   • STC Cloud Object Storage (للإنتاج)
 *   • MinIO (للتطوير)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Module } from '@nestjs/common';
import { FilesService } from './services/files.service';

@Module({
  imports: [],
  controllers: [],
  providers: [FilesService],
  exports: [FilesService],
})
export class FilesModule {}
