import { useState, useEffect, useCallback } from "react";
import {
  StatisticalReportsResponse,
  StatisticalReportsParams,
  ToolType,
} from "../types/statisticalReports";
import {
  fetchStatisticalReports,
  fetchStatisticalReportsWithRetry,
  StatisticalReportsApiError,
} from "../services/statisticalReportsService";

interface UseStatisticalReportsOptions {
  projectId: number | string | null;
  token: string | null;
  toolTypes: ToolType[]; // Array of tool types (multiple selection)
  startDate?: string;
  endDate?: string;
  enabled?: boolean;
  refetchInterval?: number;
  retry?: boolean;
  maxRetries?: number;
  onSuccess?: (data: StatisticalReportsResponse) => void;
  onError?: (error: StatisticalReportsApiError) => void;
}

interface UseStatisticalReportsReturn {
  data: StatisticalReportsResponse | null;
  isLoading: boolean;
  isError: boolean;
  error: StatisticalReportsApiError | null;
  refetch: () => Promise<void>;
  isRefetching: boolean;
}

/**
 * Custom hook for fetching statistical reports
 * NOTE: Supports MULTIPLE tool type selection (checkbox behavior)
 *
 * @example
 * ```tsx
 * const { data, isLoading, isError, error, refetch } = useStatisticalReports({
 *   projectId: activeProject?.id,
 *   token: token,
 *   toolTypes: ["job-safety-analysis", "toolbox-meeting"], // Multiple tool types
 *   startDate: "2024-10-01",
 *   endDate: "2024-10-31",
 *   enabled: true,
 *   retry: true,
 * });
 * ```
 */
export const useStatisticalReports = ({
  projectId,
  token,
  toolTypes,
  startDate,
  endDate,
  enabled = true,
  refetchInterval,
  retry = false,
  maxRetries = 3,
  onSuccess,
  onError,
}: UseStatisticalReportsOptions): UseStatisticalReportsReturn => {
  const [data, setData] = useState<StatisticalReportsResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefetching, setIsRefetching] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [error, setError] = useState<StatisticalReportsApiError | null>(null);

  const fetchData = useCallback(
    async (isRefetch = false) => {
      // Don't fetch if disabled or missing required params
      if (!enabled || !projectId || !token || !toolTypes || toolTypes.length === 0) {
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

        // Build params
        const params: StatisticalReportsParams = {
          projectId,
          toolTypes, // Array of tool types
          startDate,
          endDate,
        };

        // Choose fetch method based on retry option
        const fetchMethod = retry
          ? fetchStatisticalReportsWithRetry
          : fetchStatisticalReports;

        const result = retry
          ? await fetchMethod(params, token, maxRetries)
          : await fetchMethod(params, token);

        setData(result);
        setIsError(false);
        setError(null);

        // Call success callback
        if (onSuccess) {
          onSuccess(result);
        }
      } catch (err) {
        const reportsError = err as StatisticalReportsApiError;
        setIsError(true);
        setError(reportsError);
        setData(null);

        // Call error callback
        if (onError) {
          onError(reportsError);
        }

        console.error("Statistical reports fetch error:", reportsError);
      } finally {
        setIsLoading(false);
        setIsRefetching(false);
      }
    },
    [
      projectId,
      token,
      JSON.stringify(toolTypes), // Use JSON.stringify for array comparison
      startDate,
      endDate,
      enabled,
      retry,
      maxRetries,
      // Remove onSuccess and onError from dependencies to prevent infinite loop
    ]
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

export default useStatisticalReports;
