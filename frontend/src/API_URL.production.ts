// ============================================
// PRODUCTION API CONFIGURATION
// ============================================
// This is the PRODUCTION version of API_URL.ts
// Before building for cPanel, replace API_URL.ts with this file

const PRODUCTION = true;

const HOST = PRODUCTION
  ? "https://test.backend.nordsafe-ehs.com"  // Backend API domain
  : "http://localhost:3000";

export const FRONTEND_HOST = PRODUCTION
  ? "https://test.nordsafe-ehs.com"  // Frontend domain
  : "http://localhost:5173";

export const API_BASE_URL = HOST + "/api";
export const SDS_FILE_BASE_URL = HOST + "/sds-files";
export const UPLOADS_FILE_BASE_URL = HOST + "/uploads";
