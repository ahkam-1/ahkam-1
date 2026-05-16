/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف storage.config.ts — إعدادات تخزين الملفات (Object Storage)
 * Object Storage Configuration (STC Cloud Abstraction)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * يوفر طبقة تجريد (Abstraction) فوق خدمة التخزين السحابي
 * تتيح التبديل بين مقدمي الخدمة دون تغيير الكود:
 *   • STC Cloud Object Storage (الافتراضي — للسيادة)
 *   • AWS S3-compatible (للبيئات المحلية)
 *   • MinIO (للتطوير المحلي)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { registerAs } from '@nestjs/config';

/**
 * مفتاح التسجيل في NestJS Config
 */
export const STORAGE_CONFIG_KEY = 'storage';

/**
 * أنواع مقدمي خدمة التخزين المدعومين
 */
export type StorageProvider = 'stc-cloud' | 's3' | 'minio' | 'local';

/**
 * واجهة إعدادات التخزين
 */
export interface StorageConfiguration {
  /** مقدم الخدمة */
  provider: StorageProvider;

  /** اسم الـ Bucket */
  bucket: string;

  /** المنطقة الجغرافية */
  region: string;

  /** نقطة النهاية (Endpoint) — اختياري حسب المقدم */
  endpoint: string | null;

  /** مفاتيح الوصول (تُقرأ من Secrets فقط) */
  accessKeyId: string;
  secretAccessKey: string;

  /** SSL */
  ssl: boolean;

  /** مدة صلاحية رابط التوقيع المؤقت (بالثواني) */
  signedUrlExpirySeconds: number;

  /** الحد الأقصى لحجم الملف (بالبايت) — 50MB */
  maxFileSizeBytes: number;

  /** الأنواع المسموحة */
  allowedMimeTypes: string[];
}

/**
 * إعدادات التخزين — مُسجلة في NestJS ConfigService
 */
export const storageConfig = registerAs(
  STORAGE_CONFIG_KEY,
  (): StorageConfiguration => ({
    // ── المقدم ────────────────────────────────────────
    provider: (process.env.STORAGE_PROVIDER as StorageProvider) ?? 'minio',

    // ── Bucket & Region ───────────────────────────────
    bucket: process.env.STORAGE_BUCKET ?? 'ahkam-documents',
    region: process.env.STORAGE_REGION ?? 'sa-riyadh-1',

    // ── Endpoint ──────────────────────────────────────
    endpoint: process.env.STORAGE_ENDPOINT ?? null,

    // ── Credentials (من Secrets فقط) ──────────────────
    accessKeyId: process.env.STORAGE_ACCESS_KEY ?? '',
    secretAccessKey: process.env.STORAGE_SECRET_KEY ?? '',

    // ── SSL ───────────────────────────────────────────
    ssl: process.env.STORAGE_SSL !== 'false',

    // ── Signed URL expiry ─────────────────────────────
    signedUrlExpirySeconds: process.env.STORAGE_SIGNED_URL_EXPIRY
      ? parseInt(process.env.STORAGE_SIGNED_URL_EXPIRY, 10)
      : 3600,

    // ── File Upload Limits ────────────────────────────
    maxFileSizeBytes: 50 * 1024 * 1024, // 50 MB

    // ── Allowed MIME Types ────────────────────────────
    allowedMimeTypes: [
      'application/pdf',                  // PDF — المستندات الطبية
      'image/jpeg',                       // JPEG — صور الفواتير
      'image/png',                        // PNG
      'image/tiff',                       // TIFF — صور عالية الجودة
      'application/dicom',                // DICOM — صور الأشعة (مستقبلاً)
      'text/csv',                         // CSV — التقارير
      'application/json',                 // JSON — البيانات المنظمة
    ],
  }),
);
