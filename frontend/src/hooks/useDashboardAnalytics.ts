import { useState, useEffect, useCallback } from "react";
import { DashboardApiResponse } from "../types/dashboard";
import {
  fetchDashboardAnalytics,
  fetchDashboardAnalyticsWithRetry,
  DashboardApiError,
} from "../services/dashboardService";

interface UseDashboardAnalyticsOptions {
  projectId: number | string | null;
  token: string | null;
  startDate?: string;
  endDate?: string;
  enabled?: boolean;
  refetchInterval?: number;
  retry?: boolean;
  maxRetries?: number;
  onSuccess?: (data: DashboardApiResponse) => void;
  onError?: (error: DashboardApiError) => void;
}

interface UseDashboardAnalyticsReturn {
  data: DashboardApiResponse | null;
  isLoading: boolean;
  isError: boolean;
  error: DashboardApiError | null;
  refetch: () => Promise<void>;
  isRefetching: boolean;
}

/**
 * Custom hook for fetching dashboard analytics
 * 
 * @example
 * ```tsx
 * const { data, isLoading, isError, error, refetch } = useDashboardAnalytics({
 *   projectId: activeProject?.id,
 *   token: decodedToken?.token,
 *   startDate: '2024-01-01',
 *   endDate: '2024-12-31',
 *   enabled: true,
 *   retry: true,
 * });
 * ```
 */
export const useDashboardAnalytics = ({
  projectId,
  token,
  startDate,
  endDate,
  enabled = true,
  refetchInterval,
  retry = false,
  maxRetries = 3,
  onSuccess,
  onError,
}: UseDashboardAnalyticsOptions): UseDashboardAnalyticsReturn => {
  const [data, setData] = useState<DashboardApiResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefetching, setIsRefetching] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [error, setError] = useState<DashboardApiError | null>(null);

  const fetchData = useCallback(
    async (isRefetch = false) => {
      // Don't fetch if disabled or missing required params
      if (!enabled || !projectId || !token) {
        return;
      }

      try {
        if (isRefetch) {
          setIsRefetching(true);
        } else {
          setIsLoading(true);
        }
        setIsError(false);
        setError(null);

        // Choose fetch method based on retry option
        const result = retry
          ? await fetchDashboardAnalyticsWithRetry(projectId, token, startDate, endDate, maxRetries)
          : await fetchDashboardAnalytics(projectId, token, startDate, endDate);

        setData(result);
        setIsError(false);
        setError(null);

        // Call success callback
        if (onSuccess) {
          onSuccess(result);
        }
      } catch (err) {
        const dashboardError = err as DashboardApiError;
        setIsError(true);
        setError(dashboardError);
        setData(null);

        // Call error callback
        if (onError) {
          onError(dashboardError);
        }

        console.error("Dashboard analytics fetch error:", dashboardError);
      } finally {
        setIsLoading(false);
        setIsRefetching(false);
      }
    },
    [projectId, token, startDate, endDate, enabled, retry, maxRetries]
    // Remove onSuccess and onError from dependencies to prevent infinite loop
  );

  // Initial fetch
  useEffect(() => {
    fetchData(false);
  }, [fetchData]);

  // Auto-refetch interval
  useEffect(() => {
    if (!refetchInterval || !enabled) {
      return;
    }

    const intervalId = setInterval(() => {
      fetchData(true);
    }, refetchInterval);

    return () => clearInterval(intervalId);
  }, [refetchInterval, enabled, fetchData]);

  // Manual refetch function
  const refetch = useCallback(async () => {
    await fetchData(true);
  }, [fetchData]);

  return {
    data,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  };
};

export default useDashboardAnalytics;
