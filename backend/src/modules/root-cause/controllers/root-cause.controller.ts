/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف root-cause.controller.ts — متحكم تحليل أسباب الرفض
 * Root Cause Analysis Controller
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * Endpoints:
 *   POST /api/v1/root-cause/analyze      — تحليل سبب رفض جديد
 *   GET  /api/v1/root-cause/:id          — استعراض تحليل موجود
 *   GET  /api/v1/root-cause/claim/:id    — التحليلات المرتبطة بمطالبة
 *   GET  /api/v1/root-cause/categories   — فئات الأسباب المعروفة
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Controller, Get, Post, Body, Param, Query, Version } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { RootCauseService } from '../services/root-cause.service';
import {
  AnalyzeRejectionDto,
  RootCauseResponseDto,
  RootCauseCategoryDto,
} from '../dto/root-cause.dto';

@ApiTags('RootCause')
@ApiBearerAuth('JWT-auth')
@Controller('root-cause')
export class RootCauseController {
  constructor(private readonly rootCauseService: RootCauseService) {}

  /**
   * تحليل سبب رفض مطالبة جديد
   * يستخدم AI لاستخراج وتحليل سبب الرفض
   */
  @Post('analyze')
  @ApiOperation({
    summary: 'تحليل سبب الرفض',
    description: 'يحلل نص قرار الرفض ويستخرج السبب الجذري مع تصنيفه',
  })
  @ApiResponse({
    status: 201,
    description: 'تم التحليل بنجاح',
    type: RootCauseResponseDto,
  })
  async analyzeRejection(
    @Body() analyzeDto: AnalyzeRejectionDto,
  ): Promise<RootCauseResponseDto> {
    // TODO: تنفيذ التحليل عبر RootCauseService
    return this.rootCauseService.analyze(analyzeDto);
  }

  /**
   * استعراض تحليل موجود بمعرفه
   */
  @Get(':id')
  @ApiOperation({
    summary: 'استعراض تحليل',
    description: 'يجلب تفاصيل تحليل سبب الرفض بمعرفه',
  })
  async findOne(@Param('id') id: string): Promise<RootCauseResponseDto> {
    return this.rootCauseService.findById(id);
  }

  /**
   * جلب التحليلات المرتبطة بمطالبة معينة
   */
  @Get('claim/:claimId')
  @ApiOperation({
    summary: 'تحليلات المطالبة',
    description: 'يجلب جميع تحليلات الأسباب المرتبطة بمطالبة معينة',
  })
  async findByClaimId(
    @Param('claimId') claimId: string,
  ): Promise<RootCauseResponseDto[]> {
    return this.rootCauseService.findByClaimId(claimId);
  }

  /**
   * جلب فئات أسباب الرفض المعروفة
   * تُستخدم في القوائم المنسدلة (Dropdowns)
   */
  @Get('categories')
  @ApiOperation({
    summary: 'فئات الأسباب',
    description: 'يجلب جميع فئات أسباب الرفض المعروفة في النظام',
  })
  async getCategories(): Promise<RootCauseCategoryDto[]> {
    return this.rootCauseService.getCategories();
  }
}
