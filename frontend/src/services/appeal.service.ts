/**
 * appeal.service.ts - خدمة الاعتراضات
 * إدارة خطابات الاعتراض: إنشاء، تحديث، تقديم
 */

import { get, post, put, patch } from "./api.client";
import type {
  Appeal,
  AppealData,
  AppealPreview,
  AppealStats,
  AppealUpdate,
  SubmissionResult,
} from "@types/appeal.types";
import type { ApiResponse } from "@types/api.types";

/**
 * خدمة الاعتراضات
 */
export const appealService = {
  /**
   * إنشاء/إنشاء خطاب اعتراض جديد
   * @param claimId معرف المطالبة
   * @param data بيانات الاعتراض (القالب والتخصيصات)
   * @returns خطاب الاعتراض المُنشأ
   */
  generate: async (claimId: string, data: AppealData): Promise<Appeal> => {
    const response = await post<ApiResponse<Appeal>>(
      `/claims/${claimId}/appeal`,
      data
    );
    return response.data;
  },

  /**
   * الحصول على خطاب اعتراض لمطالبة
   * @param claimId معرف المطالبة
   * @returns خطاب الاعتراض
   */
  getByClaimId: async (claimId: string): Promise<Appeal> => {
    const response = await get<ApiResponse<Appeal>>(
      `/claims/${claimId}/appeal`
    );
    return response.data;
  },

  /**
   * الحصول على خطاب اعتراض بمعرفه
   * @param appealId معرف الاعتراض
   * @returns خطاب الاعتراض
   */
  getById: async (appealId: string): Promise<Appeal> => {
    const response = await get<ApiResponse<Appeal>>(`/appeals/${appealId}`);
    return response.data;
  },

  /**
   * تحديث خطاب اعتراض
   * @param appealId معرف الاعتراض
   * @param data بيانات التحديث
   * @returns خطاب الاعتراض المحدث
   */
  update: async (
    appealId: string,
    data: AppealUpdate
  ): Promise<Appeal> => {
    const response = await put<ApiResponse<Appeal>>(
      `/appeals/${appealId}`,
      data
    );
    return response.data;
  },

  /**
   * تحديث محتوى خطاب الاعتراض
   * @param appealId معرف الاعتراض
   * @param content المحتوى الجديد
   * @returns خطاب الاعتراض المحدث
   */
  updateContent: async (
    appealId: string,
    content: { subject?: string; body?: string }
  ): Promise<Appeal> => {
    const response = await patch<ApiResponse<Appeal>>(
      `/appeals/${appealId}/content`,
      content
    );
    return response.data;
  },

  /**
   * تقديم خطاب الاعتراض
   * @param appealId معرف الاعتراض
   * @param docs معرفات المرفقات
   * @returns نتيجة التقديم
   */
  submit: async (
    appealId: string,
    docs?: string[]
  ): Promise<SubmissionResult> => {
    const response = await post<ApiResponse<SubmissionResult>>(
      `/appeals/${appealId}/submit`,
      { attachments: docs || [] }
    );
    return response.data;
  },

  /**
   * معاينة خطاب الاعتراض قبل الإنشاء
   * @param claimId معرف المطالبة
   * @param template القالب المختار
   * @returns معاينة الخطاب
   */
  preview: async (
    claimId: string,
    template: string
  ): Promise<AppealPreview> => {
    const response = await post<ApiResponse<AppealPreview>>(
      `/claims/${claimId}/appeal/preview`,
      { template }
    );
    return response.data;
  },

  /**
   * إضافة مرفق لخطاب الاعتراض
   * @param appealId معرف الاعتراض
   * @param fileId معرف الملف
   * @returns خطاب الاعتراض المحدث
   */
  addAttachment: async (
    appealId: string,
    fileId: string
  ): Promise<Appeal> => {
    const response = await post<ApiResponse<Appeal>>(
      `/appeals/${appealId}/attachments`,
      { fileId }
    );
    return response.data;
  },

  /**
   * حذف مرفق من خطاب الاعتراض
   * @param appealId معرف الاعتراض
   * @param attachmentId معرف المرفق
   */
  removeAttachment: async (
    appealId: string,
    attachmentId: string
  ): Promise<void> => {
    await patch(`/appeals/${appealId}/attachments/${attachmentId}/remove`);
  },

  /**
   * إعادة إنشاء خطاب الاعتراض
   * @param appealId معرف الاعتراض
   * @returns خطاب الاعتراض الجديد
   */
  regenerate: async (appealId: string): Promise<Appeal> => {
    const response = await post<ApiResponse<Appeal>>(
      `/appeals/${appealId}/regenerate`
    );
    return response.data;
  },

  /**
   * الحصول على إحصائيات الاعتراضات
   * @param query معايير الاستعلام
   * @returns إحصائيات الاعتراضات
   */
  getStats: async (query?: {
    dateFrom?: string;
    dateTo?: string;
  }): Promise<AppealStats> => {
    const response = await get<ApiResponse<AppealStats>>("/appeals/stats", {
      params: query,
    });
    return response.data;
  },

  /**
   * الحصول على قائمة قوالب الاعتراض المتاحة
   * @returns قائمة القوالب
   */
  getTemplates: async (): Promise<
    Array<{
      id: string;
      name: string;
      description: string;
      category: string;
    }>
  > => {
    const response = await get<ApiResponse<
      Array<{
        id: string;
        name: string;
        description: string;
        category: string;
      }>
    >>("/appeals/templates");
    return response.data;
  },

  /**
   * تصدير خطاب الاعتراض
   * @param appealId معرف الاعتراض
   * @param format صيغة التصدير (pdf, docx)
   */
  export: async (
    appealId: string,
    format: "pdf" | "docx" = "pdf"
  ): Promise<void> => {
    const response = await get(`/appeals/${appealId}/export?format=${format}`, {
      responseType: "blob",
    });

    const blob = new Blob([response.data]);
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `appeal-${appealId}.${format}`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  },
};
