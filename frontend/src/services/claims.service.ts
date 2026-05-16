/**
 * claims.service.ts - خدمة المطالبات
 * إدارة عمليات المطالبات المرفوضة: رفع، استعراض، تحليل
 */

import { get, post, patch } from "./api.client";
import type {
  Claim,
  ClaimFilters,
  ClaimStats,
  ClaimSummary,
  PaginatedClaims,
  UploadData,
  UploadResult,
} from "@types/claim.types";
import type { RootCause, ReanalyzeOptions } from "@types/root-cause.types";
import type { ApiResponse } from "@types/api.types";

/**
 * خدمة المطالبات
 */
export const claimsService = {
  /**
   * رفع ملفات المطالبات المرفوضة
   * @param files الملفات المراد رفعها
   * @param data بيانات الرفع (شركة التأمين، نوع المطالبة، إلخ)
   * @returns نتيجة الرفع مع معرف المهمة
   */
  uploadRejected: async (
    files: File[],
    data: UploadData
  ): Promise<UploadResult> => {
    const formData = new FormData();
    files.forEach((file) => formData.append("files", file));
    formData.append("data", JSON.stringify(data));

    const response = await post<ApiResponse<UploadResult>>(
      "/claims/rejected/upload",
      formData,
      {
        headers: { "Content-Type": "multipart/form-data" },
      }
    );
    return response.data;
  },

  /**
   * الحصول على قائمة المطالبات المرفوضة
   * @param query معايير البحث والتصفية
   * @returns قائمة مطالبات مع التصفح
   */
  getRejected: async (query: {
    page?: number;
    limit?: number;
    filters?: ClaimFilters;
    sort?: string;
    order?: "asc" | "desc";
  }): Promise<PaginatedClaims> => {
    const response = await get<ApiResponse<PaginatedClaims>>(
      "/claims/rejected",
      { params: query }
    );
    return response.data;
  },

  /**
   * البحث في المطالبات
   * @param search نص البحث
   * @param filters الفلاتر الإضافية
   * @returns نتائج البحث
   */
  search: async (
    search: string,
    filters?: ClaimFilters
  ): Promise<ClaimSummary[]> => {
    const response = await get<ApiResponse<ClaimSummary[]>>("/claims/search", {
      params: { q: search, ...filters },
    });
    return response.data;
  },

  /**
   * الحصول على تفاصيل مطالبة محددة
   * @param id معرف المطالبة
   * @returns تفاصيل المطالبة الكاملة
   */
  getById: async (id: string): Promise<Claim> => {
    const response = await get<ApiResponse<Claim>>(`/claims/${id}`);
    return response.data;
  },

  /**
   * الحصول على ملخص مطالبة
   * @param id معرف المطالبة
   * @returns ملخص المطالبة
   */
  getSummary: async (id: string): Promise<ClaimSummary> => {
    const response = await get<ApiResponse<ClaimSummary>>(`/claims/${id}/summary`);
    return response.data;
  },

  /**
   * تحديث حالة المطالبة
   * @param id معرف المطالبة
   * @param status الحالة الجديدة
   * @param notes ملاحظات
   * @returns المطالبة المحدثة
   */
  updateStatus: async (
    id: string,
    status: string,
    notes?: string
  ): Promise<Claim> => {
    const response = await patch<ApiResponse<Claim>>(`/claims/${id}/status`, {
      status,
      notes,
    });
    return response.data;
  },

  /**
   * الحصول على تحليل السبب الجذري
   * @param claimId معرف المطالبة
   * @returns نتيجة التحليل
   */
  getRootCause: async (claimId: string): Promise<RootCause> => {
    const response = await get<ApiResponse<RootCause>>(
      `/claims/${claimId}/root-cause`
    );
    return response.data;
  },

  /**
   * طلب إعادة تحليل السبب الجذري
   * @param claimId معرف المطالبة
   * @param options خيارات إعادة التحليل
   * @returns نتيجة التحليل الجديدة
   */
  reanalyze: async (
    claimId: string,
    options?: ReanalyzeOptions
  ): Promise<RootCause> => {
    const response = await post<ApiResponse<RootCause>>(
      `/claims/${claimId}/root-cause/reanalyze`,
      options || {}
    );
    return response.data;
  },

  /**
   * الحصول على إحصائيات المطالبات
   * @param query معايير الاستعلام
   * @returns إحصائيات المطالبات
   */
  getStats: async (query?: {
    dateFrom?: string;
    dateTo?: string;
    payerId?: string;
    providerId?: string;
  }): Promise<ClaimStats> => {
    const response = await get<ApiResponse<ClaimStats>>("/claims/stats", {
      params: query,
    });
    return response.data;
  },

  /**
   * الحصول على المطالبات حسب الحالة
   * @param status الحالة
   * @returns قائمة المطالبات
   */
  getByStatus: async (status: string): Promise<ClaimSummary[]> => {
    const response = await get<ApiResponse<ClaimSummary[]>>("/claims/by-status", {
      params: { status },
    });
    return response.data;
  },

  /**
   * تعيين مطالبة لموظف
   * @param claimId معرف المطالبة
   * @param userId معرف الموظف
   * @returns المطالبة المحدثة
   */
  assign: async (claimId: string, userId: string): Promise<Claim> => {
    const response = await post<ApiResponse<Claim>>(`/claims/${claimId}/assign`, {
      userId,
    });
    return response.data;
  },

  /**
   * إضافة ملاحظة للمطالبة
   * @param claimId معرف المطالبة
   * @param note النص
   * @returns المطالبة المحدثة
   */
  addNote: async (claimId: string, note: string): Promise<Claim> => {
    const response = await post<ApiResponse<Claim>>(`/claims/${claimId}/notes`, {
      note,
    });
    return response.data;
  },
};
