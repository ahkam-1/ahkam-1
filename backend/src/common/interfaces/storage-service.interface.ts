/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف storage-service.interface.ts — واجهة تخزين الملفات
 * Storage Service Interface
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * طبقة تجريد (Abstraction) فوق خدمة تخزين الملفات
 * تتيح التبديل بين المقدمين دون تغيير كود الأعمال:
 *   • STC Cloud Object Storage (للإنتاج السيادي)
 *   • AWS S3 (للتوافقية)
 *   • MinIO (للتطوير المحلي)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

/**
 * نتيجة عملية رفع الملف
 */
export interface UploadResult {
  /** معرف الملف الفريد في النظام */
  fileId: string;
  /** المسار الكامل في التخزين */
  storagePath: string;
  /** رابط الوصول المؤقت (Signed URL) */
  signedUrl: string;
  /** نوع الملف (MIME Type) */
  mimeType: string;
  /** حجم الملف (بالبايت) */
  sizeBytes: number;
  /** تاريخ انتهاء رابط التوقيع */
  urlExpiryAt: Date;
}

/**
 * نتيجة عملية تحميل الملف
 */
export interface DownloadResult {
  /** محتوى الملف كـ Buffer */
  buffer: Buffer;
  /** نوع الملف */
  mimeType: string;
  /** اسم الملف الأصلي */
  originalName: string;
}

/**
 * نتيجة عملية إنشاء رابط توقيع مؤقت
 */
export interface SignedUrlResult {
  /** رابط الوصول المؤقت */
  url: string;
  /** تاريخ انتهاء الرابط */
  expiresAt: Date;
}

/**
 * خيارات رفع الملف
 */
export interface UploadOptions {
  /** المجلد الوجهة داخل الـ Bucket */
  folder?: string;
  /** اسم الملف المخصص (بدلاً من الاسم الأصلي) */
  customFileName?: string;
  /** نوع الملف المفروض (اختياري) */
  mimeType?: string;
  /** البيانات الوصفية (Metadata) */
  metadata?: Record<string, string>;
}

/**
 * واجهة خدمة التخزين — Storage Service Interface
 * كل مقدم خدمة يجب أن ينفذ هذه الواجهة
 */
export interface IStorageService {
  /**
   * رفع ملف إلى التخزين السحابي
   * @param fileBuffer — محتوى الملف
   * @param originalName — اسم الملف الأصلي
   * @param options — خيارات إضافية
   * @returns UploadResult — نتيجة عملية الرفع
   */
  upload(
    fileBuffer: Buffer,
    originalName: string,
    options?: UploadOptions,
  ): Promise<UploadResult>;

  /**
   * تحميل ملف من التخزين السحابي
   * @param fileId — معرف الملف
   * @returns DownloadResult — محتوى الملف
   */
  download(fileId: string): Promise<DownloadResult>;

  /**
   * حذف ملف من التخزين السحابي
   * @param fileId — معرف الملف
   */
  delete(fileId: string): Promise<void>;

  /**
   * إنشاء رابط توقيع مؤقت للوصول
   * @param fileId — معرف الملف
   * @param expirySeconds — مدة الصلاحية (بالثواني)
   * @returns SignedUrlResult — الرابط الموقع
   */
  generateSignedUrl(fileId: string, expirySeconds?: number): Promise<SignedUrlResult>;

  /**
   * التحقق من وجود ملف
   * @param fileId — معرف الملف
   * @returns true إذا كان الملف موجوداً
   */
  exists(fileId: string): Promise<boolean>;
}

/**
 * رمز Token للحقن في NestJS DI
 */
export const STORAGE_SERVICE_TOKEN = Symbol('IStorageService');
