import axios, { AxiosError } from "axios";
import { API_BASE_URL } from "../API_URL";
import {
  NotificationCountResponse,
  NotificationsParams,
  NotificationsResponse,
  NotificationStatus,
} from "../types/notification";

export class NotificationApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public originalError?: unknown,
  ) {
    super(message);
    this.name = "NotificationApiError";
  }
}

/**
 * Fetch action required notifications
 */
export const fetchNotifications = async (
  params: NotificationsParams,
  token: string,
): Promise<NotificationsResponse> => {
  try {
    if (!token) {
      throw new NotificationApiError("Authentication token is required", 401);
    }

    const queryParams: Record<string, string> = {};

    if (params.status) {
      queryParams.status = params.status;
    }

    if (params.entityType) {
      queryParams.entityType = params.entityType;
    }

    if (params.limit) {
      queryParams.limit = String(params.limit);
    }

    const response = await axios.get<NotificationsResponse>(
      `${API_BASE_URL}/notifications/action-required`,
      {
        params: queryParams,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 15000,
      },
    );

    if (!response.data) {
      throw new NotificationApiError("No data received from server", 500);
    }

    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<{ message?: string }>;

      if (!axiosError.response) {
        throw new NotificationApiError(
          "Network error: Unable to connect to server",
          0,
          error,
        );
      }

      const statusCode = axiosError.response.status;
      const errorMessage =
        axiosError.response.data?.message || axiosError.message;

      throw new NotificationApiError(errorMessage, statusCode, error);
    }

    if (error instanceof NotificationApiError) {
      throw error;
    }

    throw new NotificationApiError(
      "An unexpected error occurred while fetching notifications",
      500,
      error,
    );
  }
};

/**
 * Fetch notification count (for badge)
 */
export const fetchNotificationCount = async (
  token: string,
): Promise<number> => {
  try {
    if (!token) {
      throw new NotificationApiError("Authentication token is required", 401);
    }

    const response = await axios.get<NotificationCountResponse>(
      `${API_BASE_URL}/notifications/count`,
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 10000,
      },
    );

    return response.data.count;
  } catch (error) {
    console.error("Error fetching notification count:", error);
    return 0; // Return 0 on error to avoid breaking UI
  }
};

/**
 * Mark notification as read
 */
export const markNotificationAsRead = async (
  notificationId: number,
  token: string,
): Promise<void> => {
  try {
    if (!token) {
      throw new NotificationApiError("Authentication token is required", 401);
    }

    await axios.patch(
      `${API_BASE_URL}/notifications/${notificationId}/read`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 10000,
      },
    );
  } catch (error) {
    console.error("Error marking notification as read:", error);
    throw error;
  }
};

/**
 * Mark all notifications as read
 */
export const markAllNotificationsAsRead = async (
  token: string,
): Promise<void> => {
  try {
    if (!token) {
      throw new NotificationApiError("Authentication token is required", 401);
    }

    await axios.patch(
      `${API_BASE_URL}/notifications/read-all`,
      {},
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 10000,
      },
    );
  } catch (error) {
    console.error("Error marking all notifications as read:", error);
    throw error;
  }
};

/**
 * Update notification status
 */
export const updateNotificationStatus = async (
  notificationId: number,
  status: NotificationStatus,
  token: string,
): Promise<void> => {
  try {
    if (!token) {
      throw new NotificationApiError("Authentication token is required", 401);
    }

    await axios.patch(
      `${API_BASE_URL}/notifications/${notificationId}/status`,
      { status },
      {
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 10000,
      },
    );
  } catch (error) {
    console.error("Error updating notification status:", error);
    throw error;
  }
};

export default {
  fetchNotifications,
  fetchNotificationCount,
  markNotificationAsRead,
  markAllNotificationsAsRead,
  updateNotificationStatus,
};
