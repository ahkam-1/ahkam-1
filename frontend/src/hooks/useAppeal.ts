/**
 * useAppeal.ts - Hook الاعتراض
 * إدارة خطابات الاعتراض: إنشاء، تحديث، تقديم
 */

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { appealService } from "@services/appeal.service";
import type {
  Appeal,
  AppealData,
  AppealPreview,
  AppealStats,
  AppealUpdate,
  SubmissionResult,
} from "@types/appeal.types";

const appealKeys = {
  all: ["appeals"] as const,
  detail: (id: string) => [...appealKeys.all, id] as const,
  byClaim: (claimId: string) => [...appealKeys.all, "claim", claimId] as const,
  preview: (claimId: string, template: string) =>
    [...appealKeys.all, "preview", claimId, template] as const,
  stats: (query?: unknown) => [...appealKeys.all, "stats", query] as const,
};

/**
 * Hook الحصول على خطاب الاعتراض لمطالبة
 */
export function useAppealByClaim(claimId: string) {
  return useQuery<Appeal>({
    queryKey: appealKeys.byClaim(claimId),
    queryFn: () => appealService.getByClaimId(claimId),
    enabled: !!claimId,
  });
}

/**
 * Hook الحصول على خطاب اعتراض بمعرفه
 */
export function useAppealDetail(appealId: string) {
  return useQuery<Appeal>({
    queryKey: appealKeys.detail(appealId),
    queryFn: () => appealService.getById(appealId),
    enabled: !!appealId,
  });
}

/**
 * Hook الحصول على معاينة الاعتراض
 */
export function useAppealPreview(claimId: string, template: string) {
  return useQuery<AppealPreview>({
    queryKey: appealKeys.preview(claimId, template),
    queryFn: () => appealService.preview(claimId, template),
    enabled: !!claimId && !!template,
  });
}

/**
 * Hook إنشاء خطاب اعتراض
 */
export function useGenerateAppeal() {
  const queryClient = useQueryClient();

  return useMutation<Appeal, Error, { claimId: string; data: AppealData }>({
    mutationFn: ({ claimId, data }) => appealService.generate(claimId, data),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: appealKeys.byClaim(variables.claimId),
      });
    },
  });
}

/**
 * Hook تحديث خطاب الاعتراض
 */
export function useUpdateAppeal(appealId: string) {
  const queryClient = useQueryClient();

  return useMutation<Appeal, Error, AppealUpdate>({
    mutationFn: (data) => appealService.update(appealId, data),
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: appealKeys.detail(appealId),
      });
    },
  });
}

/**
 * Hook تقديم خطاب الاعتراض
 */
export function useSubmitAppeal() {
  const queryClient = useQueryClient();

  return useMutation<
    SubmissionResult,
    Error,
    { appealId: string; docs?: string[] }
  >({
    mutationFn: ({ appealId, docs }) => appealService.submit(appealId, docs),
    onSuccess: (_, variables) => {
      queryClient.invalidateQueries({
        queryKey: appealKeys.detail(variables.appealId),
      });
    },
  });
}

/**
 * Hook الحصول على إحصائيات الاعتراضات
 */
export function useAppealStats(query?: { dateFrom?: string; dateTo?: string }) {
  return useQuery<AppealStats>({
    queryKey: appealKeys.stats(query),
    queryFn: () => appealService.getStats(query),
  });
}

/**
 * Hook تجميعي لإدارة الاعتراض
 */
export function useAppeal(claimId: string) {
  const { data: appeal, isLoading, error } = useAppealByClaim(claimId);
  const generateMutation = useGenerateAppeal();
  const submitMutation = useSubmitAppeal();

  return {
    appeal,
    isLoading,
    error,
    hasAppeal: !!appeal,
    appealStatus: appeal?.status,
    generate: generateMutation.mutate,
    isGenerating: generateMutation.isPending,
    submit: (docs?: string[]) => {
      if (appeal?.id) {
        return submitMutation.mutate({ appealId: appeal.id, docs });
      }
    },
    isSubmitting: submitMutation.isPending,
  };
}
