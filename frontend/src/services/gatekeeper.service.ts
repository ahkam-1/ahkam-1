/**
 * gatekeeper.service.ts - خدمة الفحص المسبق
 * التحقق من صحة المطالبات قبل الإرسال للتأمين
 */

import { get, post } from "./api.client";
import type {
  PrecheckData,
  PrecheckResult,
  BulkPrecheckResult,
  StatsQuery,
  PrecheckDashboardStats,
} from "@types/gatekeeper.types";
import type { ApiResponse } from "@types/api.types";

/**
 * خدمة الفحص المسبق
 */
export const gatekeeperService = {
  /**
   * إجراء فحص مسبق على مطالبة
   * @param data بيانات المطالبة للفحص
   * @returns نتيجة الفحص مع التوصيات
   */
  precheck: async (data: PrecheckData): Promise<PrecheckResult> => {
    const response = await post<ApiResponse<PrecheckResult>>(
      "/gatekeeper/precheck",
      data
    );
    return response.data;
  },

  /**
   * فحص مجموعة من المطالبات
   * @param dataArray مصفوفة بيانات المطالبات
   * @returns نتائج الفحص الجماعي
   */
  precheckBulk: async (
    dataArray: PrecheckData[]
  ): Promise<BulkPrecheckResult> => {
    const response = await post<ApiResponse<BulkPrecheckResult>>(
      "/gatekeeper/precheck/bulk",
      { claims: dataArray }
    );
    return response.data;
  },

  /**
   * الحصول على نتيجة فحص محددة
   * @param checkId معرف الفحص
   * @returns نتيجة الفحص
   */
  getResult: async (checkId: string): Promise<PrecheckResult> => {
    const response = await get<ApiResponse<PrecheckResult>>(
      `/gatekeeper/results/${checkId}`
    );
    return response.data;
  },

  /**
   * الحصول على نتيجة فحص لمطالبة محددة
   * @param claimId معرف المطالبة
   * @returns نتيجة الفحص
   */
  getResultByClaimId: async (claimId: string): Promise<PrecheckResult> => {
    const response = await get<ApiResponse<PrecheckResult>>(
      `/gatekeeper/results/claim/${claimId}`
    );
    return response.data;
  },

  /**
   * الحصول على إحصائيات الفحص المسبق
   * @param query معايير الاستعلام
   * @returns إحصائيات الفحص
   */
  getStats: async (query?: StatsQuery): Promise<PrecheckDashboardStats> => {
    const response = await get<ApiResponse<PrecheckDashboardStats>>(
      "/gatekeeper/stats",
      { params: query }
    );
    return response.data;
  },

  /**
   * الحصول على حالة مهمة الفحص الجماعي
   * @param jobId معرف المهمة
   * @returns حالة المهمة
   */
  getBulkStatus: async (jobId: string): Promise<BulkPrecheckResult> => {
    const response = await get<ApiResponse<BulkPrecheckResult>>(
      `/gatekeeper/precheck/bulk/${jobId}`
    );
    return response.data;
  },

  /**
   * الحصول على قائمة القواعد النشطة
   * @returns قائمة القواعد
   */
  getActiveRules: async (): Promise<
    Array<{
      id: string;
      name: string;
      description: string;
      type: string;
      severity: string;
      enabled: boolean;
    }>
  > => {
    const response = await get<ApiResponse<
      Array<{
        id: string;
        name: string;
        description: string;
        type: string;
        severity: string;
        enabled: boolean;
      }>
    >>("/gatekeeper/rules");
    return response.data;
  },
};
