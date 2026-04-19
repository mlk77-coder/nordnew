import { useState, useEffect, useCallback } from "react";
import {
  ActivityLogResponse,
  ActivityLogParams,
} from "../types/activityLog";
import {
  fetchActivityLogs,
  fetchActivityLogsWithRetry,
  ActivityLogApiError,
} from "../services/activityLogService";

interface UseActivityLogsOptions {
  token: string | null;
  limit?: number;
  days?: number;
  companyId?: number | string;
  projectId?: number | string;
  enabled?: boolean;
  refetchInterval?: number;
  retry?: boolean;
  maxRetries?: number;
  onSuccess?: (data: ActivityLogResponse) => void;
  onError?: (error: ActivityLogApiError) => void;
}

interface UseActivityLogsReturn {
  data: ActivityLogResponse | null;
  isLoading: boolean;
  isError: boolean;
  error: ActivityLogApiError | null;
  refetch: () => Promise<void>;
  isRefetching: boolean;
}

/**
 * Custom hook for fetching activity logs (last updates)
 * Only works for super admin users
 *
 * @example
 * ```tsx
 * const { data, isLoading, isError, error, refetch } = useActivityLogs({
 *   token: token,
 *   limit: 10,
 *   days: 3,
 *   enabled: isSuperAdmin,
 *   retry: true,
 * });
 * ```
 */
export const useActivityLogs = ({
  token,
  limit = 10,
  days = 3,
  companyId,
  projectId,
  enabled = true,
  refetchInterval,
  retry = false,
  maxRetries = 3,
  onSuccess,
  onError,
}: UseActivityLogsOptions): UseActivityLogsReturn => {
  const [data, setData] = useState<ActivityLogResponse | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefetching, setIsRefetching] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [error, setError] = useState<ActivityLogApiError | null>(null);

  const fetchData = useCallback(
    async (isRefetch = false) => {
      // Don't fetch if disabled or missing required params
      if (!enabled || !token) {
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
        const params: ActivityLogParams = {
          limit,
          days,
          companyId,
          projectId,
        };

        // Choose fetch method based on retry option
        const fetchMethod = retry
          ? fetchActivityLogsWithRetry
          : fetchActivityLogs;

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
        const activityError = err as ActivityLogApiError;
        setIsError(true);
        setError(activityError);
        setData(null);

        // Call error callback
        if (onError) {
          onError(activityError);
        }

        console.error("Activity logs fetch error:", activityError);
      } finally {
        setIsLoading(false);
        setIsRefetching(false);
      }
    },
    [token, limit, days, companyId, projectId, enabled, retry, maxRetries]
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

export default useActivityLogs;
