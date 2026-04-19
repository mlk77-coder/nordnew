// Dashboard Analytics Types

export interface WeeklyData {
  name: string;
  value: number;
  count: number;
}

export interface ReportStatistics {
  title: string;
  total: number;
  percentageChange: number;
  data: WeeklyData[];
}

export interface SiteMonitoringStatistics extends ReportStatistics {
  count: number;
  trend: "up" | "down";
}

export interface CasesInvestigationsStatistics extends ReportStatistics {
  count: number;
  trend: "up" | "down";
}

export interface DashboardAnalytics {
  deviations: ReportStatistics;
  siteMonitoring: SiteMonitoringStatistics;
  casesInvestigations: CasesInvestigationsStatistics;
  permitToWork: ReportStatistics;
  hazop: ReportStatistics;
  riskAssessment: ReportStatistics;
  jsa: ReportStatistics;
  toolboxTalk: ReportStatistics;
  checklist: ReportStatistics;
}

export interface DashboardApiResponse {
  deviations: ReportStatistics;
  siteMonitoring: SiteMonitoringStatistics;
  casesInvestigations: CasesInvestigationsStatistics;
  permitToWork: ReportStatistics;
  hazop: ReportStatistics;
  riskAssessment: ReportStatistics;
  jsa: ReportStatistics;
  toolboxTalk: ReportStatistics;
  checklist: ReportStatistics;
}
