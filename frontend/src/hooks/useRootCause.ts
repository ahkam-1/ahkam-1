/**
 * useRootCause.ts - Hook Root Cause
 * إدارة تحليل السبب الجذري للمطالبات
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { claimsService } from "@services/claims.service";
import type { RootCause, RootCauseSummary, ReanalyzeOptions } from "@types/root-cause.types";

const rootCauseKeys = {
  all: ["rootCause"] as const,
  detail: (claimId: string) => [...rootCauseKeys.all, claimId] as const,
  summary: (claimId: string) => [...rootCauseKeys.all, "summary", claimId] as const,
};

/**
 * Hook الحصول على تحليل السبب الجذري
 */
export function useRootCauseAnalysis(claimId: string) {
  return useQuery<RootCause>({
    queryKey: rootCauseKeys.detail(claimId),
    queryFn: () => claimsService.getRootCause(claimId),
    enabled: !!claimId,
    staleTime: 5 * 60 * 1000, // 5 دقائق
  });
}

/**
 * Hook إعادة تحليل السبب الجذري
 */
export function useReanalyze(claimId: string) {
  const queryClient = useQueryClient();

  return useMutation<RootCause, Error, ReanalyzeOptions | undefined>({
    mutationFn: (options) => claimsService.reanalyze(claimId, options),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: rootCauseKeys.detail(claimId),
      });
    },
  });
}

/**
 * Hook تجميعي لتحليل السبب الجذري
 */
export function useRootCause(claimId: string) {
  const { data: rootCause, isLoading, error } = useRootCauseAnalysis(claimId);
  const reanalyzeMutation = useReanalyze(claimId);

  const hasIssues = (rootCause?.issues?.length ?? 0) > 0;
  const hasMissingDocs = (rootCause?.missingDocuments?.length ?? 0) > 0;
  const canAppeal = rootCause?.canAppeal ?? false;
  const appealSuccessProbability = rootCause?.appealSuccessProbability ?? 0;

  return {
    rootCause,
    isLoading,
    error,
    hasIssues,
    hasMissingDocs,
    canAppeal,
    appealSuccessProbability,
    reanalyze: reanalyzeMutation.mutate,
    isReanalyzing: reanalyzeMutation.isPending,
  };
}
