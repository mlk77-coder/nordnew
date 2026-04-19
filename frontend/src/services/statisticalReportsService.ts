import axios, { AxiosError } from "axios";
import { API_BASE_URL } from "../API_URL";
import {
  StatisticalReportsParams,
  StatisticalReportsResponse,
} from "../types/statisticalReports";

export class StatisticalReportsApiError extends Error {
  constructor(
    message: string,
    public statusCode?: number,
    public originalError?: unknown,
  ) {
    super(message);
    this.name = "StatisticalReportsApiError";
  }
}

/**
 * Fetch statistical reports data with multiple tool type support
 * @param params - Query parameters (supports multiple tool types)
 * @param token - JWT authentication token
 * @returns Statistical reports data
 * @throws StatisticalReportsApiError if the request fails
 */
export const fetchStatisticalReports = async (
  params: StatisticalReportsParams,
  token: string,
): Promise<StatisticalReportsResponse> => {
  try {
    // Validate inputs
    if (!params.projectId) {
      throw new StatisticalReportsApiError("Project ID is required", 400);
    }

    if (!token) {
      throw new StatisticalReportsApiError(
        "Authentication token is required",
        401,
      );
    }

    // Convert toolTypes array to comma-separated string
    const toolTypesString = params.toolTypes.join(',');

    // Build query parameters
    const queryParams: Record<string, string> = {
      projectId: String(params.projectId),
      toolTypes: toolTypesString, // Multiple tool types as comma-separated string
    };

    // Add date range if provided
    if (params.startDate) {
      queryParams.startDate = params.startDate;
    }

    if (params.endDate) {
      queryParams.endDate = params.endDate;
    }

    // Make API request
    const response = await axios.get<StatisticalReportsResponse>(
      `${API_BASE_URL}/dashboard/statistical-reports`,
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
      throw new StatisticalReportsApiError("No data received from server", 500);
    }

    // Validate response structure
    if (
      !response.data.lineChartData ||
      !response.data.barChartData ||
      !Array.isArray(response.data.lineChartData) ||
      !Array.isArray(response.data.barChartData)
    ) {
      throw new StatisticalReportsApiError("Invalid response structure", 500);
    }

    return response.data;
  } catch (error) {
    // Handle Axios errors
    if (axios.isAxiosError(error)) {
      const axiosError = error as AxiosError<{ message?: string }>;

      // Network error
      if (!axiosError.response) {
        throw new StatisticalReportsApiError(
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
          throw new StatisticalReportsApiError(
            `Bad Request: ${errorMessage}`,
            400,
            error,
          );
        case 401:
          throw new StatisticalReportsApiError(
            "Unauthorized: Please log in again",
            401,
            error,
          );
        case 403:
          throw new StatisticalReportsApiError(
            `Access Denied: ${errorMessage}`,
            403,
            error,
          );
        case 404:
          throw new StatisticalReportsApiError(
            `Not Found: ${errorMessage}`,
            404,
            error,
          );
        case 500:
          throw new StatisticalReportsApiError(
            "Server Error: Please try again later",
            500,
            error,
          );
        default:
          throw new StatisticalReportsApiError(
            `Error: ${errorMessage}`,
            statusCode,
            error,
          );
      }
    }

    // Handle custom errors
    if (error instanceof StatisticalReportsApiError) {
      throw error;
    }

    // Handle unknown errors
    throw new StatisticalReportsApiError(
      "An unexpected error occurred while fetching statistical reports",
      500,
      error,
    );
  }
};

/**
 * Fetch statistical reports with retry logic
 * @param params - Query parameters
 * @param token - JWT authentication token
 * @param maxRetries - Maximum number of retry attempts (default: 3)
 * @returns Statistical reports data
 */
export const fetchStatisticalReportsWithRetry = async (
  params: StatisticalReportsParams,
  token: string,
  maxRetries: number = 3,
): Promise<StatisticalReportsResponse> => {
  let lastError: StatisticalReportsApiError | null = null;

  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      return await fetchStatisticalReports(params, token);
    } catch (error) {
      lastError = error as StatisticalReportsApiError;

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
          `Retrying statistical reports fetch (attempt ${attempt + 1}/${maxRetries})...`,
        );
      }
    }
  }

  throw (
    lastError ||
    new StatisticalReportsApiError(
      "Failed to fetch statistical reports after retries",
      500,
    )
  );
};

export default {
  fetchStatisticalReports,
  fetchStatisticalReportsWithRetry,
};
