/**
 * Claims Controller
 * متحكم المطالبات - إدارة المطالبات المرفوضة والفحص المسبق
 * 
 * يحتوي على جميع نقاط النهاية (Endpoints) الخاصة بإدارة المطالبات المرفوضة:
 * - رفع ملفات المطالبات المرفوضة (Upload)
 * - استعراض واسترجاع المطالبات المرفوضة (List/Get)
 * - تحليل سبب الرفض (Root Cause Analysis)
 * - توليد وإدارة خطابات الاعتراض (Appeal Letters)
 * - تقديم الاعتراض نهائيًا (Submission)
 * 
 * @module ClaimsModule
 */

import {
  Controller,
  Get,
  Post,
  Put,
  Body,
  Param,
  Query,
  UploadedFiles,
  UseInterceptors,
  HttpCode,
  HttpStatus,
} from '@nestjs/common';
import { FilesInterceptor } from '@nestjs/platform-express';

// ─── DTOs ─────────────────────────────────────────────────────────────
import { UploadRejectedClaimsDto } from '../dto/upload-rejected-claims.dto';
import { RejectedClaimsQueryDto } from '../dto/rejected-claims-query.dto';
import { GenerateAppealDto } from '../dto/generate-appeal.dto';
import { UpdateAppealDto } from '../dto/update-appeal.dto';
import { SubmitAppealDto } from '../dto/submit-appeal.dto';

// ─── Response Interfaces ──────────────────────────────────────────────
import {
  PaginatedResponse,
  UploadResultResponse,
  RejectedClaimSummary,
  RejectedClaimDetailResponse,
  RootCauseResponse,
  AppealResponse,
  SubmissionResultResponse,
  User,
} from '../../../common/interfaces/api-responses.interface';

// ─── Decorators ───────────────────────────────────────────────────────
import { CurrentUser } from '../../../common/decorators/current-user.decorator';

// ─── Services & Workflows (Injected) ──────────────────────────────────
// ملاحظة: هذه الـ Services يتم حقنها عبر NestJS DI Container
import { IntakeRejectedWorkflow } from '../workflows/intake-rejected.workflow';
import { PrepareAppealWorkflow } from '../workflows/prepare-appeal.workflow';
import { PrecheckSubmissionWorkflow } from '../workflows/precheck-submission.workflow';
import { RootCauseService } from '../services/root-cause.service';
import { AppealService } from '../services/appeal.service';
import { GatekeeperService } from '../../gatekeeper/services/gatekeeper.service';

@Controller('claims')
export class ClaimsController {
  constructor(
    /** سير عمل استقبال المطالبات المرفوضة */
    private readonly intakeWorkflow: IntakeRejectedWorkflow,
    /** سير عمل إعداد الاعتراض */
    private readonly prepareAppealWorkflow: PrepareAppealWorkflow,
    /** سير عمل الفحص المسبق */
    private readonly precheckWorkflow: PrecheckSubmissionWorkflow,
    /** خدمة تحليل سبب الرفض */
    private readonly rootCauseService: RootCauseService,
    /** خدمة الاعتراضات */
    private readonly appealService: AppealService,
    /** خدمة الفاحص المسبق (Gatekeeper) */
    private readonly gatekeeperService: GatekeeperService,
  ) {}

  // ═══════════════════════════════════════════════════════════════════════
  // نقاط نهاية المطالبات المرفوضة (Rejected Claims Endpoints)
  // ═══════════════════════════════════════════════════════════════════════

  /**
   * POST /claims/rejected/upload
   * رفع ملفات المطالبات المرفوضة (EOB/ERA files)
   * 
   * يقبل ملفات PDF أو Excel تحتوي على قائمة المطالبات المرفوضة من شركة التأمين
   * ويقوم ببدء سير عمل الاستيعاب (Intake Workflow) لمعالجتها
   * 
   * @param files - الملفات المرفوعة (EOB/ERA)
   * @param dto - بيانات الرفع (معرف التأمين، اسم الدفعة، الملاحظات)
   * @param user - المستخدم الحالي
   * @returns نتيجة عملية الرفع مع معرف الدفعة
   */
  @Post('rejected/upload')
  @UseInterceptors(FilesInterceptor('files'))
  @HttpCode(HttpStatus.ACCEPTED)
  async uploadRejectedClaims(
    @UploadedFiles() files: Express.Multer.File[],
    @Body() dto: UploadRejectedClaimsDto,
    @CurrentUser() user: User,
  ): Promise<UploadResultResponse> {
    // ── Validation ────────────────────────────────────────────────────
    // التحقق من وجود ملفات مرفوعة
    if (!files || files.length === 0) {
      // يتم رمي استثناء BadRequest تلقائيًا أو يمكن التعامل معه هنا
    }

    // ── Delegate to Workflow ──────────────────────────────────────────
    // تفويض العملية إلى سير عمل الاستيعاب
    // لا يوجد منطق أعمال هنا - فقط تنسيق المدخلات وتمريرها
    const result = await this.intakeWorkflow.execute({
      files,
      insurerId: dto.insurerId,
      batchName: dto.batchName,
      notes: dto.notes,
      uploadedBy: user.id,
      clinicId: user.clinicId,
    });

    return result;
  }

  /**
   * GET /claims/rejected
   * استعراض قائمة المطالبات المرفوضة مع التصفية والتقسيم
   * 
   * يدعم التصفية حسب:
   * - شركة التأمين (insurerId)
   * - الحالة (status: pending, analyzed, appealed, resolved)
   * - نطاق التاريخ (fromDate, toDate)
   * - البحث النصي (search)
   * 
   * @param query - معاملات الاستعلام والتصفية
   * @param user - المستخدم الحالي
   * @returns قائمة مُصفحة من ملخصات المطالبات المرفوضة
   */
  @Get('rejected')
  async getRejectedClaims(
    @Query() query: RejectedClaimsQueryDto,
    @CurrentUser() user: User,
  ): Promise<PaginatedResponse<RejectedClaimSummary>> {
    // ── Build Query Filters ───────────────────────────────────────────
    const filters = {
      clinicId: user.clinicId,
      insurerId: query.insurerId,
      status: query.status,
      fromDate: query.fromDate,
      toDate: query.toDate,
      search: query.search,
      page: query.page,
      limit: query.limit,
    };

    // ── Delegate to Service ───────────────────────────────────────────
    const result = await this.intakeWorkflow.listRejectedClaims(filters);

    return result;
  }

  /**
   * GET /claims/rejected/:id
   * استرجاع تفاصيل مطالبة مرفوضة بالكامل
   * 
   * يجلب التفاصيل الكاملة لمطالبة مرفوضة محددة بما فيها:
   * - معلومات المريض والطبيب
   * - أكواد CDT و ICD
   * - الملفات المرفقة
   * - تحليل سبب الرفض (إن وجد)
   * - معلومات الاعتراض (إن وجد)
   * 
   * @param claimId - معرف المطالبة
   * @param user - المستخدم الحالي
   * @returns تفاصيل المطالبة المرفوضة الكاملة
   */
  @Get('rejected/:id')
  async getRejectedClaim(
    @Param('id') claimId: string,
    @CurrentUser() user: User,
  ): Promise<RejectedClaimDetailResponse> {
    // ── Delegate to Service ───────────────────────────────────────────
    const claim = await this.intakeWorkflow.getRejectedClaimDetail(
      claimId,
      user.clinicId,
    );

    return claim;
  }

  /**
   * GET /claims/rejected/:id/root-cause
   * استرجاع تحليل سبب الرفض والمستندات الناقصة
   * 
   * يعرض نتيجة تحليل الذكاء الاصطناعي لسبب رفض المطالبة،
   * بما في ذلك الأكواد المستخرجة، المستندات الناقصة، والإصلاحات المقترحة
   * 
   * @param claimId - معرف المطالبة
   * @param user - المستخدم الحالي
   * @returns تحليل سبب الرفض (Root Cause Analysis)
   */
  @Get('rejected/:id/root-cause')
  async getRootCause(
    @Param('id') claimId: string,
    @CurrentUser() user: User,
  ): Promise<RootCauseResponse> {
    // ── Delegate to RootCauseService ──────────────────────────────────
    const rootCause = await this.rootCauseService.getRootCause(
      claimId,
      user.clinicId,
    );

    return rootCause;
  }

  /**
   * POST /claims/rejected/:id/reanalyze
   * إعادة تحليل المطالبة لتحديد سبب الرفض
   * 
   * يقوم بإعادة تشغيل تحليل الذكاء الاصطناعي على المطالبة
   * لتحديث سبب الرفض بناءً على أحدث البيانات والمستندات
   * 
   * @param claimId - معرف المطالبة
   * @param user - المستخدم الحالي
   * @returns تحليل سبب الرفض المُحدث
   */
  @Post('rejected/:id/reanalyze')
  @HttpCode(HttpStatus.OK)
  async reanalyzeClaim(
    @Param('id') claimId: string,
    @CurrentUser() user: User,
  ): Promise<RootCauseResponse> {
    // ── Delegate to RootCauseService ──────────────────────────────────
    const result = await this.rootCauseService.reanalyzeClaim(
      claimId,
      user.clinicId,
      user.id,
    );

    return result;
  }

  // ═══════════════════════════════════════════════════════════════════════
  // نقاط نهاية الاعتراضات (Appeal Endpoints)
  // ═══════════════════════════════════════════════════════════════════════

  /**
   * POST /claims/rejected/:id/appeal
   * توليد خطاب اعتراض (Appeal Letter)
   * 
   * يُنشئ خطاب اعتراج مخصص بناءً على:
   * - تحليل سبب الرفض (Root Cause)
   * - القالب المختار (Template)
   * - اللغة المفضلة (عربي/إنجليزي)
   * - الملاحظات المخصصة
   * 
   * @param claimId - معرف المطالبة
   * @param dto - بيانات توليد الاعتراض (القالب، اللغة، الملاحظات)
   * @param user - المستخدم الحالي
   * @returns خطاب الاعتراض المولد
   */
  @Post('rejected/:id/appeal')
  @HttpCode(HttpStatus.CREATED)
  async generateAppeal(
    @Param('id') claimId: string,
    @Body() dto: GenerateAppealDto,
    @CurrentUser() user: User,
  ): Promise<AppealResponse> {
    // ── Delegate to PrepareAppealWorkflow ─────────────────────────────
    const appeal = await this.prepareAppealWorkflow.generateAppeal({
      claimId,
      clinicId: user.clinicId,
      templateId: dto.templateId,
      customNotes: dto.customNotes,
      language: dto.language,
      generatedBy: user.id,
    });

    return appeal;
  }

  /**
   * GET /claims/rejected/:id/appeal
   * استرجاع خطاب الاعتراض الحالي للمطالبة
   * 
   * @param claimId - معرف المطالبة
   * @param user - المستخدم الحالي
   * @returns خطاب الاعتراض (إن وجد)
   */
  @Get('rejected/:id/appeal')
  async getAppeal(
    @Param('id') claimId: string,
    @CurrentUser() user: User,
  ): Promise<AppealResponse> {
    // ── Delegate to AppealService ─────────────────────────────────────
    const appeal = await this.appealService.getAppeal(claimId, user.clinicId);

    return appeal;
  }

  /**
   * PUT /claims/rejected/:id/appeal
   * تحديث خطاب الاعتراض
   * 
   * يسمح للمستخدم بتحرير نص خطاب الاعتراض المولد
   * قبل تقديمه نهائيًا
   * 
   * @param claimId - معرف المطالبة
   * @param dto - بيانات التحديث (النص المعدل، الملاحظات)
   * @param user - المستخدم الحالي
   * @returns خطاب الاعتراض المُحدث
   */
  @Put('rejected/:id/appeal')
  async updateAppeal(
    @Param('id') claimId: string,
    @Body() dto: UpdateAppealDto,
    @CurrentUser() user: User,
  ): Promise<AppealResponse> {
    // ── Delegate to AppealService ─────────────────────────────────────
    const updatedAppeal = await this.appealService.updateAppeal({
      claimId,
      clinicId: user.clinicId,
      letterText: dto.letterText,
      customNotes: dto.customNotes,
      updatedBy: user.id,
    });

    return updatedAppeal;
  }

  /**
   * POST /claims/rejected/:id/appeal/submit
   * تقديم الاعتراض نهائيًا إلى شركة التأمين
   * 
   * يقوم بتغيير حالة الاعتراض من "مسودة" إلى "مُقدَّم"
   * وإرفاق المستندات المحددة مع الاعتراض
   * 
   * @param claimId - معرف المطالبة
   * @param dto - معرفات المستندات المراد إرفاقها
   * @param user - المستخدم الحالي
   * @returns نتيجة عملية التقديم
   */
  @Post('rejected/:id/appeal/submit')
  @HttpCode(HttpStatus.OK)
  async submitAppeal(
    @Param('id') claimId: string,
    @Body() dto: SubmitAppealDto,
    @CurrentUser() user: User,
  ): Promise<SubmissionResultResponse> {
    // ── Delegate to AppealService ─────────────────────────────────────
    const result = await this.appealService.submitAppeal({
      claimId,
      clinicId: user.clinicId,
      submittedDocuments: dto.submittedDocuments,
      submittedBy: user.id,
    });

    return result;
  }
}
