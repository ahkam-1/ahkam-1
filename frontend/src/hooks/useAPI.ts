/**
 * useAPI.ts - Hook الـ API العام
 * توفير دالة fetch مع إدارة الحالة والأخطاء
 */

import { useState, useCallback, useRef } from "react";

interface UseAPIOptions {
  onSuccess?: (data: unknown) => void;
  onError?: (error: string) => void;
  showToast?: boolean;
}

interface UseAPIState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
}

/**
 * Hook عام لتنفيذ طلبات API
 */
export function useAPI<T = unknown>(options: UseAPIOptions = {}) {
  const [state, setState] = useState<UseAPIState<T>>({
    data: null,
    isLoading: false,
    error: null,
  });

  const abortControllerRef = useRef<AbortController | null>(null);

  /**
   * تنفيذ طلب
   */
  const execute = useCallback(
    async (apiCall: () => Promise<T>): Promise<T | null> => {
      // إلغاء الطلب السابق إن وجد
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }

      abortControllerRef.current = new AbortController();

      setState((prev) => ({ ...prev, isLoading: true, error: null }));

      try {
        const result = await apiCall();
        setState({ data: result, isLoading: false, error: null });
        options.onSuccess?.(result);
        return result;
      } catch (error) {
        const message =
          error instanceof Error ? error.message : "حدث خطأ غير متوقع";
        setState({ data: null, isLoading: false, error: message });
        options.onError?.(message);
        return null;
      }
    },
    [options]
  );

  /**
   * إعادة تعيين الحالة
   */
  const reset = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    setState({ data: null, isLoading: false, error: null });
  }, []);

  return {
    ...state,
    execute,
    reset,
  };
}

/**
 * Hook لاستخدام AbortController
 */
export function useAbortController() {
  const abortControllerRef = useRef<AbortController | null>(null);

  const getController = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
    abortControllerRef.current = new AbortController();
    return abortControllerRef.current;
  }, []);

  const abort = useCallback(() => {
    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }
  }, []);

  return { getController, abort };
}
