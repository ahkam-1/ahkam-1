/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف appeal.controller.ts — متحكم الاستئناف
 * Appeal Controller
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * Endpoints:
 *   POST /api/v1/appeals              — إنشاء استئناف جديد
 *   GET  /api/v1/appeals/:id          — استعراض استئناف
 *   GET  /api/v1/appeals/claim/:id    — استئنافات المطالبة
 *   PATCH /api/v1/appeals/:id/status  — تحديث الحالة
 *   POST /api/v1/appeals/:id/submit   — تقديم الاستئناف
 *   GET  /api/v1/appeals/:id/letter   — تحميل خطاب الاستئناف
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import {
  Controller,
  Get,
  Post,
  Patch,
  Body,
  Param,
  Query,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { AppealService } from '../services/appeal.service';
import {
  CreateAppealDto,
  AppealResponseDto,
  UpdateAppealStatusDto,
  AppealFiltersDto,
} from '../dto/appeal.dto';

@ApiTags('Appeal')
@ApiBearerAuth('JWT-auth')
@Controller('appeals')
export class AppealController {
  constructor(private readonly appealService: AppealService) {}

  /**
   * إنشاء استئناف جديد لمطالبة مرفوضة
   */
  @Post()
  @ApiOperation({
    summary: 'إنشاء استئناف',
    description: 'يُنشأ طلب استئناف جديد بناءً على تحليل سبب الرفض',
  })
  @ApiResponse({ status: 201, description: 'تم إنشاء الاستئناف', type: AppealResponseDto })
  async create(@Body() createDto: CreateAppealDto): Promise<AppealResponseDto> {
    return this.appealService.create(createDto);
  }

  /**
   * استعراض استئناف بمعرفه
   */
  @Get(':id')
  @ApiOperation({ summary: 'استعراض استئناف', description: 'يجلب تفاصيل الاستئناف بمعرفه' })
  async findOne(@Param('id') id: string): Promise<AppealResponseDto> {
    return this.appealService.findById(id);
  }

  /**
   * جلب استئنافات مطالبة معينة
   */
  @Get('claim/:claimId')
  @ApiOperation({ summary: 'استئنافات المطالبة', description: 'يجلب جميع الاستئنافات المرتبطة بمطالبة' })
  async findByClaimId(@Param('claimId') claimId: string): Promise<AppealResponseDto[]> {
    return this.appealService.findByClaimId(claimId);
  }

  /**
   * تحديث حالة الاستئناف
   */
  @Patch(':id/status')
  @ApiOperation({
    summary: 'تحديث الحالة',
    description: 'تحديث حالة الاستئناف (مسودة → مُرسل → قيد المراجعة → ... )',
  })
  async updateStatus(
    @Param('id') id: string,
    @Body() updateDto: UpdateAppealStatusDto,
  ): Promise<AppealResponseDto> {
    return this.appealService.updateStatus(id, updateDto);
  }

  /**
   * تقديم الاستئناف (Submit)
   * ينقل الاستئناف من حالة "مسودة" إلى "مُرسل"
   */
  @Post(':id/submit')
  @ApiOperation({
    summary: 'تقديم الاستئناف',
    description: 'يُغلق الاستئناف ويُرسى إلى شركة التأمين مع المستندات المرفقة',
  })
  async submit(@Param('id') id: string): Promise<AppealResponseDto> {
    return this.appealService.submit(id);
  }

  /**
   * تحميل خطاب الاستئناف بصيغة PDF
   */
  @Get(':id/letter')
  @ApiOperation({
    summary: 'تحميل خطاب الاستئناف',
    description: 'يُولد ويُرجع ملف PDF لخطاب الاستئناف',
  })
  async downloadLetter(@Param('id') id: string): Promise<{ downloadUrl: string }> {
    return this.appealService.generateLetter(id);
  }
}
