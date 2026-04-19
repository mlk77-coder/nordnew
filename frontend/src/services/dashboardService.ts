import axios, { AxiosError } from "axios";
import { API_BASE_URL } from "../API_URL";
import { DashboardApiResponse } from "../types/dashboard";

// Custom error class for dashboard API errors
export class DashboardApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public originalError?: unknown,
  ) {
    super(message);
    this.name = "DashboardApiError";
  }
}

/**
 * Fetch dashboard analytics for a specific project
 * @param projectId - The ID of the project
 * @param token - JWT authentication token
 * @param startDate - Optional start date for filtering (YYYY-MM-DD)
 * @param endDate - Optional end date for filtering (YYYY-MM-DD)
 * @returns Dashboard analytics data
 * @throws DashboardApiError if the request fails
 */
export const fetchDashboardAnalytics = async (
  projectId: number | string,
  token: string,
  startDate?: string,
  endDate?: string,
): Promise<DashboardApiResponse> => {
  try {
    // Validate inputs
    if (!projectId) {
      throw new DashboardApiError("Project ID is required", 400);
    }

    if (!token) {
      throw new DashboardApiError("Authentication token is required", 401);
    }

    // Build query parameters
    const params: Record<string, any> = { projectId };
    if (startDate) params.startDate = startDate;
    if (endDate) params.endDate = endDate;

    // Make API request
    const response = await axios.get<DashboardApiResponse>(
      `${API_BASE_URL}/dashboard/analytics`,
      {
        params,
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        timeout: 10000, // 10 second timeout
      },
    );

    // Validate response data
    if (!response.data) {
      throw new DashboardApiError("No data received from server", 500);
    }

    // Validate response structure
    if (
      !response.data.deviations ||
      !response.data.siteMonitoring ||
      !response.data.casesInvestigations ||
      !response.data.permitToWork ||
      !response.data.hazop ||
      !response.data.riskAssessment ||
      !response.data.jsa ||
      !response.data.toolboxTalk ||
      !response.data.checklist
    ) {
      throw new DashboardApiError("Invalid response structure", 500);
    }

    return response.data;
  } catch (error) {
    // Handle Axios errors
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<{ message?: string }>;

      // Network error
      if (!axiosError.response) {
        throw new DashboardApiError(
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
          throw new DashboardApiError(
            `Bad Request: ${errorMessage}`,
            400,
            error,
          );
        case 401:
          throw new DashboardApiError(
            "Unauthorized: Please log in again",
            401,
            error,
          );
        case 403:
          throw new DashboardApiError(
            `Access Denied: ${errorMessage}`,
            403,
            error,
          );
        case 404:
          throw new DashboardApiError(`Not Found: ${errorMessage}`, 404, error);
        case 500:
          throw new DashboardApiError(
            "Server Error: Please try again later",
            500,
            error,
          );
        default:
          throw new DashboardApiError(
            `Error: ${errorMessage}`,
            statusCode,
            error,
          );
      }
    }

    // Handle custom errors
    if (error instanceof DashboardApiError) {
      throw error;
    }

    // Handle unknown errors
    throw new DashboardApiError(
      "An unexpected error occurred while fetching dashboard data",
      500,
      error,
    );
  }
};

/**
 * Fetch dashboard analytics with retry logic
 * @param projectId - The ID of the project
 * @param token - JWT authentication token
 * @param startDate - Optional start date for filtering (YYYY-MM-DD)
 * @param endDate - Optional end date for filtering (YYYY-MM-DD)
 * @param maxRetries - Maximum number of retry attempts (default: 3)
 * @returns Dashboard analytics data
 */
export const fetchDashboardAnalyticsWithRetry = async (
  projectId: number | string,
  token: string,
  startDate?: string,
  endDate?: string,
  maxRetries: number = 3,
): Promise<DashboardApiResponse> => {
  let lastError: DashboardApiError | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchDashboardAnalytics(projectId, token, startDate, endDate);
    } catch (error) {
      lastError = error as DashboardApiError;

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
          `Retrying dashboard fetch (attempt ${attempt + 1}/${maxRetries})...`,
        );
      }
    }
  }

  throw (
    lastError ||
    new DashboardApiError("Failed to fetch dashboard data after retries", 500)
  );
};

export default {
  fetchDashboardAnalytics,
  fetchDashboardAnalyticsWithRetry,
};
