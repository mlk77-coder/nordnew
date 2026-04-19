import { useState, useEffect, useCallback } from "react";
import {
  NotificationsResponse,
  NotificationsParams,
} from "../types/notification";
import {
  fetchNotifications,
  fetchNotificationCount,
  NotificationApiError,
} from "../services/notificationService";

interface UseNotificationsOptions {
  token: string | null;
  params?: NotificationsParams;
  enabled?: boolean;
  refetchInterval?: number;
  onSuccess?: (data: NotificationsResponse) => void;
  onError?: (error: NotificationApiError) => void;
}

interface UseNotificationsReturn {
  data: NotificationsResponse | null;
  count: number;
  isLoading: boolean;
  isError: boolean;
  error: NotificationApiError | null;
  refetch: () => Promise<void>;
  refetchCount: () => Promise<void>;
  isRefetching: boolean;
}

/**
 * Custom hook for fetching notifications
 */
export const useNotifications = ({
  token,
  params = {},
  enabled = true,
  refetchInterval,
  onSuccess,
  onError,
}: UseNotificationsOptions): UseNotificationsReturn => {
  const [data, setData] = useState<NotificationsResponse | null>(null);
  const [count, setCount] = useState<number>(0);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [isRefetching, setIsRefetching] = useState<boolean>(false);
  const [isError, setIsError] = useState<boolean>(false);
  const [error, setError] = useState<NotificationApiError | null>(null);

  const fetchData = useCallback(
    async (isRefetch = false) => {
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

        const result = await fetchNotifications(params, token);

        setData(result);
        setIsError(false);
        setError(null);

        if (onSuccess) {
          onSuccess(result);
        }
      } catch (err) {
        const notificationError = err as NotificationApiError;
        setIsError(true);
        setError(notificationError);
        setData(null);

        if (onError) {
          onError(notificationError);
        }

        console.error("Notifications fetch error:", notificationError);
      } finally {
        setIsLoading(false);
        setIsRefetching(false);
      }
    },
    [token, JSON.stringify(params), enabled] // Use JSON.stringify for params to avoid infinite loop
  );

  const fetchCount = useCallback(async () => {
    if (!enabled || !token) {
      return;
    }

    try {
      const result = await fetchNotificationCount(token);
      setCount(result);
    } catch (err) {
      console.error("Error fetching notification count:", err);
      // Set count to 0 on error to avoid breaking UI
      setCount(0);
    }
  }, [token, enabled]);

  // Initial fetch - only run when token or enabled changes
  useEffect(() => {
    if (!enabled || !token) return;
    
    fetchData(false);
    fetchCount();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, enabled]);

  // Auto-refetch interval
  useEffect(() => {
    if (!refetchInterval || !enabled || !token) {
      return;
    }

    const intervalId = setInterval(() => {
      fetchData(true);
      fetchCount();
    }, refetchInterval);

    return () => clearInterval(intervalId);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [refetchInterval, enabled, token]);

  const refetch = useCallback(async () => {
    await fetchData(true);
  }, [fetchData]);

  const refetchCount = useCallback(async () => {
    await fetchCount();
  }, [fetchCount]);

  return {
    data,
    count,
    isLoading,
    isError,
    error,
    refetch,
    refetchCount,
    isRefetching,
  };
};

export default useNotifications;
