import axios, { AxiosError } from "axios";
import { API_BASE_URL } from "../API_URL";
import { ActivityLogParams, ActivityLogResponse } from "../types/activityLog";

export class ActivityLogApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public originalError?: unknown,
  ) {
    super(message);
    this.name = "ActivityLogApiError";
  }
}

/**
 * Fetch activity logs (last updates)
 * @param params - Query parameters
 * @param token - JWT authentication token
 * @returns Activity log data
 * @throws ActivityLogApiError if the request fails
 */
export const fetchActivityLogs = async (
  params: ActivityLogParams,
  token: string,
): Promise<ActivityLogResponse> => {
  try {
    // Validate inputs
    if (!token) {
      throw new ActivityLogApiError("Authentication token is required", 401);
    }

    // Build query parameters
    const queryParams: Record<string, string> = {};

    if (params.limit) {
      queryParams.limit = String(params.limit);
    }

    if (params.days) {
      queryParams.days = String(params.days);
    }

    if (params.companyId) {
      queryParams.companyId = String(params.companyId);
    }

    if (params.projectId) {
      queryParams.projectId = String(params.projectId);
    }

    // Make API request
    const response = await axios.get<ActivityLogResponse>(
      `${API_BASE_URL}/dashboard/last-updates`,
      {
        params: queryParams,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 15000, // 15 second timeout
      },
    );

    // Validate response data
    if (!response.data) {
      throw new ActivityLogApiError("No data received from server", 500);
    }

    // Validate response structure
    if (!response.data.activities || !Array.isArray(response.data.activities)) {
      throw new ActivityLogApiError("Invalid response structure", 500);
    }

    return response.data;
  } catch (error) {
    // Handle Axios errors
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<{ message?: string }>;

      // Network error
      if (!axiosError.response) {
        throw new ActivityLogApiError(
          "Network error: Unable to connect to server. Please check your internet connection.",
          0,
          error,
        );
      }

      // HTTP error responses
      const statusCode = axiosError.response.status;
      const errorMessage =
        axiosError.response.data?.message || axiosError.message;

      switch (statusCode) {
        case 400:
          throw new ActivityLogApiError(
            `Bad Request: ${errorMessage}`,
            400,
            error,
          );
        case 401:
          throw new ActivityLogApiError(
            "Unauthorized: Please log in again",
            401,
            error,
          );
        case 403:
          throw new ActivityLogApiError(
            `Access Denied: ${errorMessage}`,
            403,
            error,
          );
        case 404:
          throw new ActivityLogApiError(
            `Not Found: ${errorMessage}`,
            404,
            error,
          );
        case 500:
          throw new ActivityLogApiError(
            "Server Error: Please try again later",
            500,
            error,
          );
        default:
          throw new ActivityLogApiError(
            `Error: ${errorMessage}`,
            statusCode,
            error,
          );
      }
    }

    // Handle custom errors
    if (error instanceof ActivityLogApiError) {
      throw error;
    }

    // Handle unknown errors
    throw new ActivityLogApiError(
      "An unexpected error occurred while fetching activity logs",
      500,
      error,
    );
  }
};

/**
 * Fetch activity logs with retry logic
 * @param params - Query parameters
 * @param token - JWT authentication token
 * @param maxRetries - Maximum number of retry attempts (default: 3)
 * @returns Activity log data
 */
export const fetchActivityLogsWithRetry = async (
  params: ActivityLogParams,
  token: string,
  maxRetries: number = 3,
): Promise<ActivityLogResponse> => {
  let lastError: ActivityLogApiError | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchActivityLogs(params, token);
    } catch (error) {
      lastError = error as ActivityLogApiError;

      // Don't retry on client errors (4xx)
      if (
        lastError.statusCode &&
        lastError.statusCode >= 400 &&
        lastError.statusCode < 500
      ) {
        throw lastError;
      }

      // Wait before retrying (exponential backoff)
      if (attempt < maxRetries) {
        const delay = Math.min(1000 * Math.pow(2, attempt - 1), 5000);
        await new Promise((resolve) => setTimeout(resolve, delay));
        console.log(
          `Retrying activity logs fetch (attempt ${attempt + 1}/${maxRetries})...`,
        );
      }
    }
  }

  throw (
    lastError ||
    new ActivityLogApiError("Failed to fetch activity logs after retries", 500)
  );
};

export default {
  fetchActivityLogs,
  fetchActivityLogsWithRetry,
};
