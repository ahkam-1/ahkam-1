/**
 * useClaims.ts - Hook المطالبات
 * إدارة جلب وتحديث بيانات المطالبات
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useCallback } from "react";
import { claimsService } from "@services/claims.service";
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

// مفاتيح التخزين المؤقت
const claimKeys = {
  all: ["claims"] as const,
  rejected: (query: unknown) => [...claimKeys.all, "rejected", query] as const,
  detail: (id: string) => [...claimKeys.all, "detail", id] as const,
  summary: (id: string) => [...claimKeys.all, "summary", id] as const,
  stats: (query?: unknown) => [...claimKeys.all, "stats", query] as const,
  rootCause: (claimId: string) =>
    [...claimKeys.all, "rootCause", claimId] as const,
  search: (q: string) => [...claimKeys.all, "search", q] as const,
};

/**
 * Hook الحصول على قائمة المطالبات المرفوضة
 */
export function useRejectedClaims(
  query: {
    page?: number;
    limit?: number;
    filters?: ClaimFilters;
    sort?: string;
    order?: "asc" | "desc";
  } = {}
) {
  return useQuery<PaginatedClaims>({
    queryKey: claimKeys.rejected(query),
    queryFn: () => claimsService.getRejected(query),
  });
}

/**
 * Hook الحصول على تفاصيل مطالبة
 */
export function useClaimDetail(claimId: string) {
  return useQuery<Claim>({
    queryKey: claimKeys.detail(claimId),
    queryFn: () => claimsService.getById(claimId),
    enabled: !!claimId,
  });
}

/**
 * Hook الحصول على ملخص مطالبة
 */
export function useClaimSummary(claimId: string) {
  return useQuery<ClaimSummary>({
    queryKey: claimKeys.summary(claimId),
    queryFn: () => claimsService.getSummary(claimId),
    enabled: !!claimId,
  });
}

/**
 * Hook البحث في المطالبات
 */
export function useClaimsSearch(search: string, filters?: ClaimFilters) {
  return useQuery<ClaimSummary[]>({
    queryKey: claimKeys.search(search),
    queryFn: () => claimsService.search(search, filters),
    enabled: search.length >= 2,
  });
}

/**
 * Hook الحصول على إحصائيات المطالبات
 */
export function useClaimStats(query?: {
  dateFrom?: string;
  dateTo?: string;
  payerId?: string;
  providerId?: string;
}) {
  return useQuery<ClaimStats>({
    queryKey: claimKeys.stats(query),
    queryFn: () => claimsService.getStats(query),
  });
}

/**
 * Hook الحصول على تحليل السبب الجذري
 */
export function useRootCause(claimId: string) {
  return useQuery<RootCause>({
    queryKey: claimKeys.rootCause(claimId),
    queryFn: () => claimsService.getRootCause(claimId),
    enabled: !!claimId,
  });
}

/**
 * Hook رفع المطالبات المرفوضة
 */
export function useUploadRejected() {
  const queryClient = useQueryClient();

  return useMutation<UploadResult, Error, { files: File[]; data: UploadData }>(
    {
      mutationFn: ({ files, data }) =>
        claimsService.uploadRejected(files, data),
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: claimKeys.all });
      },
    }
  );
}

/**
 * Hook إعادة تحليل السبب الجذري
 */
export function useReanalyzeRootCause(claimId: string) {
  const queryClient = useQueryClient();

  return useMutation<RootCause, Error, ReanalyzeOptions | undefined>({
    mutationFn: (options) => claimsService.reanalyze(claimId, options),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: claimKeys.rootCause(claimId),
      });
    },
  });
}

/**
 * Hook تحديث حالة المطالبة
 */
export function useUpdateClaimStatus() {
  const queryClient = useQueryClient();

  return useMutation<
    Claim,
    Error,
    { id: string; status: string; notes?: string }
  >({
    mutationFn: ({ id, status, notes }) =>
      claimsService.updateStatus(id, status, notes),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: claimKeys.detail(variables.id),
      });
      queryClient.invalidateQueries({ queryKey: claimKeys.all });
    },
  });
}

/**
 * Hook تجميعي للمطالبات
 */
export function useClaims() {
  const queryClient = useQueryClient();

  const invalidateAll = useCallback(() => {
    queryClient.invalidateQueries({ queryKey: claimKeys.all });
  }, [queryClient]);

  return {
    invalidateAll,
  };
}
