// Statistical Reports Types - Multiple Selection Support

export type ToolType =
  | "job-safety-analysis"
  | "risk-assessment"
  | "toolbox-meeting"
  | "pre-task-checklist"
  | "permit-to-work"
  | "hazop";

export interface ToolTypeData {
  type: ToolType;
  name: string;
  color: string;
  count: number;
  totalReports: number;
}

export interface LineChartDataPoint {
  day: string;
  [toolTypeName: string]: number | string; // Dynamic keys for each tool type
}

export interface BarChartDataPoint {
  day: string;
  [toolTypeName: string]: number | string; // Dynamic keys for each tool type
}

export interface DateRange {
  start: string;
  end: string;
  totalDays: number;
}

export interface StatisticalReportsSummary {
  totalTools: number;
  totalReports: number;
}

export interface StatisticalReportsResponse {
  lineChartData: LineChartDataPoint[];
  barChartData: BarChartDataPoint[];
  toolTypesData: ToolTypeData[]; // Array of selected tool types
  dateRange: DateRange;
  summary: StatisticalReportsSummary;
}

export interface StatisticalReportsParams {
  projectId: number | string;
  toolTypes: ToolType[]; // Array of tool types (multiple selection)
  startDate?: string;
  endDate?: string;
}

// Tool type configuration
export const TOOL_TYPE_CONFIG: Record<ToolType, { name: string; color: string }> = {
  "job-safety-analysis": { name: "JSA", color: "#0B3558" },
  "risk-assessment": { name: "Risk Assessment", color: "#1BB489" },
  "toolbox-meeting": { name: "Toolbox Talk", color: "#3B6594" },
  "pre-task-checklist": { name: "Checklist", color: "#9E0D0D" },
  "permit-to-work": { name: "PTW", color: "#172E4E" },
  "hazop": { name: "HAZOP/HAZID", color: "#36D399" },
};
