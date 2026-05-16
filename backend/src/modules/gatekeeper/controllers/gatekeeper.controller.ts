/**
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * ملف gatekeeper.controller.ts — متحكم التحقق المسبق
 * Gatekeeper Controller (Pre-Submission Validation)
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 * Endpoints:
 *   POST /api/v1/gatekeeper/check    — فحص شامل للمطالبة
 *   POST /api/v1/gatekeeper/docs     — فحص المستندات
 *   POST /api/v1/gatekeeper/coding   — فحص التكويد الطبي
 *   POST /api/v1/gatekeeper/duplicate — فحص التكرار
 *   GET  /api/v1/gatekeeper/rules    — قائمة قواعد التحقق
 * ━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
 */

import { Controller, Post, Get, Body, Param } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { GatekeeperService } from '../services/gatekeeper.service';
import {
  PrecheckRequestDto,
  PrecheckResponseDto,
  ValidationRuleDto,
  DocumentCheckDto,
  CodingCheckDto,
} from '../dto/gatekeeper.dto';

@ApiTags('Gatekeeper')
@ApiBearerAuth('JWT-auth')
@Controller('gatekeeper')
export class GatekeeperController {
  constructor(private readonly gatekeeperService: GatekeeperService) {}

  /**
   * فحص شامل لمطالبة قبل التقديم
   */
  @Post('check')
  @ApiOperation({
    summary: 'فحص شامل قبل التقديم',
    description: 'يفحص المطالبة من جميع الجوانب قبل التقديم لشركة التأمين',
  })
  @ApiResponse({ status: 200, description: 'نتيجة الفحص', type: PrecheckResponseDto })
  async fullCheck(@Body() dto: PrecheckRequestDto): Promise<PrecheckResponseDto> {
    return this.gatekeeperService.fullCheck(dto);
  }

  /**
   * فحص المستندات المرفقة
   */
  @Post('docs')
  @ApiOperation({
    summary: 'فحص المستندات',
    description: 'يتحقق من اكتمال وجودة المستندات المرفقة',
  })
  async checkDocuments(@Body() dto: DocumentCheckDto): Promise<PrecheckResponseDto> {
    return this.gatekeeperService.checkDocuments(dto);
  }

  /**
   * فحص التكويد الطبي (ICD-10, CPT)
   */
  @Post('coding')
  @ApiOperation({
    summary: 'فحص التكويد الطبي',
    description: 'يتحقق من صحة أكواد ICD-10 و CPT المستخدمة',
  })
  async checkCoding(@Body() dto: CodingCheckDto): Promise<PrecheckResponseDto> {
    return this.gatekeeperService.checkCoding(dto);
  }

  /**
   * فحص وجود مطالبة مكررة
   */
  @Post('duplicate/:claimId')
  @ApiOperation({
    summary: 'فحص التكرار',
    description: 'يتحقق من عدم وجود مطالبة مكررة لنفس الخدمة والمريض',
  })
  async checkDuplicate(@Param('claimId') claimId: string): Promise<PrecheckResponseDto> {
    return this.gatekeeperService.checkDuplicate(claimId);
  }

  /**
   * جلب قواعد التحقق المُفعّلة
   */
  @Get('rules')
  @ApiOperation({
    summary: 'قواعد التحقق',
    description: 'يجلب جميع قواعد التحقق المُفعّلة في النظام',
  })
  async getRules(): Promise<ValidationRuleDto[]> {
    return this.gatekeeperService.getActiveRules();
  }
}
