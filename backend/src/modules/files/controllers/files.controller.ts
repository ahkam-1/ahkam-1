/**
 * Files Controller
 * متحكم الملفات - رفع وتحميل ملفات المطالبات
 * 
 * يحتوي على جميع نقاط النهاية (Endpoints) الخاصة بإدارة الملفات:
 * - رفع ملف واحد (Single Upload)
 * - رفع مجموعة ملفات (Batch Upload)
 * - استرجاع معلومات الملف (File Info)
 * - تحميل الملف (File Download)
 * - حذف الملف (File Delete)
 * 
 * الملفات المدعومة:
 * - PDF: تقارير أشعة، خطط علاجية، فواتير
 * - Images: صور أشعة (X-Ray)، صور إكلينيكية
 * - Documents: ملفات Word، ملفات نصية
 * 
 * @module FilesModule
 */

import {
  Controller,
  Get,
  Post,
  Delete,
  Param,
  Body,
  UploadedFile,
  UploadedFiles,
  UseInterceptors,
  HttpCode,
  HttpStatus,
  Res,
} from '@nestjs/common';
import { FileInterceptor, FilesInterceptor } from '@nestjs/platform-express';
import { Response } from 'express';

// ─── DTOs ─────────────────────────────────────────────────────────────
import { UploadFileDto } from '../dto/upload-file.dto';
import { UploadBatchDto } from '../dto/upload-batch.dto';

// ─── Response Interfaces ──────────────────────────────────────────────
import {
  UploadedFileResponse,
  BatchUploadResponse,
  FileInfoResponse,
  User,
} from '../../../common/interfaces/api-responses.interface';

// ─── Decorators ───────────────────────────────────────────────────────
import { CurrentUser } from '../../../common/decorators/current-user.decorator';

// ─── Services (Injected) ──────────────────────────────────────────────
import { FilesService } from '../services/files.service';
import { ObjectStorageService } from '../../../infrastructure/storage/object-storage.service';

@Controller('files')
export class FilesController {
  constructor(
    /** خدمة إدارة الملفات (Business Logic) */
    private readonly fileService: FilesService,
    /** خدمة التخزين السحابي (S3/MinIO) */
    private readonly storageService: ObjectStorageService,
  ) {}

  // ═══════════════════════════════════════════════════════════════════════
  // نقاط نهاية رفع الملفات (Upload Endpoints)
  // ═══════════════════════════════════════════════════════════════════════

  /**
   * POST /files/upload
   * رفع ملف واحد (Single File Upload)
   * 
   * يرفع ملفًا واحدًا إلى نظام التخزين السحابي ويربطه بمطالبة محددة.
   * يدعم أنواع الملفات التالية: PDF, PNG, JPG, JPEG, DOC, DOCX
   * 
   * بعد الرفع بنجاح:
   * - يتم تخزين الملف في S3/MinIO
   * - يتم تسجيل البيانات الوصفية في قاعدة البيانات
   * - يتم بدء عملية OCR تلقائيًا (لملفات PDF والصور)
   * 
   * @param file - الملف المرفوع (Multer File)
   * @param dto - بيانات الرفع (معرف المطالبة، نوع الملف)
   * @param user - المستخدم الحالي
   * @returns معلومات الملف المرفوع
   */
  @Post('upload')
  @UseInterceptors(FileInterceptor('file'))
  @HttpCode(HttpStatus.CREATED)
  async uploadFile(
    @UploadedFile() file: Express.Multer.File,
    @Body() dto: UploadFileDto,
    @CurrentUser() user: User,
  ): Promise<UploadedFileResponse> {
    // ── Validation ────────────────────────────────────────────────────
    // التحقق من وجود ملف مرفوع
    if (!file) {
      // يتم رمي BadRequestException تلقائيًا
    }

    // ── Delegate to FilesService ──────────────────────────────────────
    // تفويض العملية بالكامل إلى خدمة الملفات
    // الـ Controller لا يحتوي على أي منطق تخزين أو معالجة
    const result = await this.fileService.uploadSingleFile({
      file,
      claimId: dto.claimId,
      fileType: dto.fileType,
      uploadedBy: user.id,
      clinicId: user.clinicId,
    });

    return result;
  }

  /**
   * POST /files/upload/batch
   * رفع مجموعة ملفات دفعة واحدة (Batch Upload)
   * 
   * يرفع مجموعة من الملفات في عملية واحدة، جميعها مرتبطة
   * بنفس المطالبة. يُستخدم عند رفع مجموعة مستندات
   * (أشعة، خطط علاجية، فواتير) لنفس المريض.
   * 
   * @param files - الملفات المرفوعة (Multer Files Array)
   * @param dto - بيانات الرفع (معرف المطالبة)
   * @param user - المستخدم الحالي
   * @returns معلومات جميع الملفات المرفوعة + ملخص النتيجة
   */
  @Post('upload/batch')
  @UseInterceptors(FilesInterceptor('files'))
  @HttpCode(HttpStatus.CREATED)
  async uploadBatch(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: UploadBatchDto,
    @CurrentUser() user: User,
  ): Promise<BatchUploadResponse> {
    // ── Validation ────────────────────────────────────────────────────
    if (!files || files.length === 0) {
      // يتم رمي BadRequestException تلقائيًا
    }

    // ── Delegate to FilesService ──────────────────────────────────────
    const result = await this.fileService.uploadBatchFiles({
      files,
      claimId: dto.claimId,
      uploadedBy: user.id,
      clinicId: user.clinicId,
    });

    return result;
  }

  // ═══════════════════════════════════════════════════════════════════════
  // نقاط نهاية إدارة الملفات (File Management Endpoints)
  // ═══════════════════════════════════════════════════════════════════════

  /**
   * GET /files/:id
   * استرجاع معلومات ملف (File Information)
   * 
   * يجلب البيانات الوصفية للملف بما في ذلك:
   * - اسم الملف ونوعه وحجمه
   * - حالة OCR (pending, processing, completed, failed)
   * - عدد الصفحات (لملفات PDF)
   * - المستخدم الذي رفع الملف
   * - رابط تحميل مؤقت (Signed URL)
   * 
   * @param fileId - معرف الملف
   * @param user - المستخدم الحالي
   * @returns معلومات الملف الكاملة
   */
  @Get(':id')
  async getFile(
    @Param('id') fileId: string,
    @CurrentUser() user: User,
  ): Promise<FileInfoResponse> {
    // ── Delegate to FilesService ──────────────────────────────────────
    const fileInfo = await this.fileService.getFileInfo(
      fileId,
      user.clinicId,
    );

    return fileInfo;
  }

  /**
   * GET /files/:id/download
   * تحميل ملف (File Download)
   * 
   * يقوم بجلب الملف من التخزين السحابي وتوجيهه كـ Stream
   * إلى المستخدم. يدعم نقطة النهاية HTTP Range Requests
   * للسماح باستئناف التحميل.
   * 
   * الأمان:
   * - التحقق من أن الملف ينتمي لعيادة المستخدم
   * - استخدام روابط موقعة مؤقتًا (Signed URLs)
   * - تسجيل عملية التحميل في سجل الأحداث (Audit Log)
   * 
   * @param fileId - معرف الملف
   * @param user - المستخدم الحالي
   * @param res - كائن الاستجابة (Express Response)
   */
  @Get(':id/download')
  async downloadFile(
    @Param('id') fileId: string,
    @CurrentUser() user: User,
    @Res() res: Response,
  ): Promise<void> {
    // ── Delegate to FilesService ──────────────────────────────────────
    // يقوم الـ Service بإرجاع Stream مع headers مناسبة
    const fileStream = await this.fileService.downloadFile(
      fileId,
      user.clinicId,
    );

    // ── Set Headers ───────────────────────────────────────────────────
    // تعيين Headers للتحميل (Content-Type, Content-Disposition)
    res.set({
      'Content-Type': fileStream.mimeType,
      'Content-Disposition': `attachment; filename="${fileStream.fileName}"`,
      'Content-Length': fileStream.fileSize,
    });

    // ── Pipe Stream to Response ──────────────────────────────────────
    fileStream.stream.pipe(res);
  }

  /**
   * DELETE /files/:id
   * حذف ملف (File Deletion)
   * 
   * يقوم بحذف الملف من التخزين السحابي وقاعدة البيانات.
   * يتم التحقق من صلاحيات المستخدم قبل الحذف.
   * 
   * ملاحظة: لا يمكن حذف ملف مرتبط بمطالبة مُقدَّمة بالفعل.
   * 
   * @param fileId - معرف الملف المراد حذفه
   * @param user - المستخدم الحالي
   * @returns { success: boolean }
   */
  @Delete(':id')
  @HttpCode(HttpStatus.OK)
  async deleteFile(
    @Param('id') fileId: string,
    @CurrentUser() user: User,
  ): Promise<{ success: boolean }> {
    // ── Delegate to FilesService ──────────────────────────────────────
    await this.fileService.deleteFile(fileId, user.clinicId, user.id);

    return { success: true };
  }
}
