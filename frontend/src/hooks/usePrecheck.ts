/**
 * usePrecheck.ts - Hook الفحص المسبق
 * إدارة عمليات الفحص المسبق للمطالبات
 */

import { useCallback, useState } from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { gatekeeperService } from "@services/gatekeeper.service";
import type {
  PrecheckData,
  PrecheckResult,
  BulkPrecheckResult,
  StatsQuery,
  PrecheckDashboardStats,
} from "@types/gatekeeper.types";

const precheckKeys = {
  all: ["precheck"] as const,
  result: (id: string) => [...precheckKeys.all, "result", id] as const,
  stats: (query?: unknown) => [...precheckKeys.all, "stats", query] as const,
  bulk: (jobId: string) => [...precheckKeys.all, "bulk", jobId] as const,
};

/**
 * Hook إجراء فحص مسبق
 */
export function usePrecheck() {
  const queryClient = useQueryClient();

  return useMutation<PrecheckResult, Error, PrecheckData>({
    mutationFn: (data) => gatekeeperService.precheck(data),
    onSuccess: (result) => {
      queryClient.setQueryData(precheckKeys.result(result.id), result);
    },
  });
}

/**
 * Hook الحصول على نتيجة فحص
 */
export function usePrecheckResult(checkId: string) {
  return useQuery<PrecheckResult>({
    queryKey: precheckKeys.result(checkId),
    queryFn: () => gatekeeperService.getResult(checkId),
    enabled: !!checkId,
  });
}

/**
 * Hook فحص جماعي
 */
export function useBulkPrecheck() {
  const queryClient = useQueryClient();

  return useMutation<BulkPrecheckResult, Error, PrecheckData[]>({
    mutationFn: (dataArray) => gatekeeperService.precheckBulk(dataArray),
    onSuccess: (result) => {
      queryClient.setQueryData(precheckKeys.bulk(result.jobId), result);
    },
  });
}

/**
 * Hook الحصول على حالة الفحص الجماعي
 */
export function useBulkPrecheckStatus(jobId: string) {
  return useQuery<BulkPrecheckResult>({
    queryKey: precheckKeys.bulk(jobId),
    queryFn: () => gatekeeperService.getBulkStatus(jobId),
    enabled: !!jobId,
    refetchInterval: (data) =>
      data?.status === "processing" ? 2000 : false,
  });
}

/**
 * Hook الحصول على إحصائيات الفحص المسبق
 */
export function usePrecheckStats(query?: StatsQuery) {
  return useQuery<PrecheckDashboardStats>({
    queryKey: precheckKeys.stats(query),
    queryFn: () => gatekeeperService.getStats(query),
  });
}

/**
 * Hook تجميعي للفحص المسبق
 */
export function usePrecheckFlow() {
  const precheckMutation = usePrecheck();
  const [lastResult, setLastResult] = useState<PrecheckResult | null>(null);

  const runPrecheck = useCallback(
    async (data: PrecheckData) => {
      const result = await precheckMutation.mutateAsync(data);
      setLastResult(result);
      return result;
    },
    [precheckMutation]
  );

  return {
    runPrecheck,
    result: lastResult,
    isLoading: precheckMutation.isPending,
    error: precheckMutation.error,
    reset: () => setLastResult(null),
  };
}
