import {
  AssessmentRounded,
  AssignmentRounded,
  ConstructionRounded,
  FactCheckRounded,
  ForumRounded,
  ScienceRounded,
} from "@mui/icons-material";
import {
  Alert,
  Avatar,
  Box,
  Button,
  ButtonGroup,
  Card,
  CardContent,
  Checkbox,
  CircularProgress,
  FormControlLabel,
  Grid,
  IconButton,
  Menu,
  TextField,
  Typography,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import {
  AlertCircle,
  BarChart3,
  ChevronDown,
  Eye,
  FileText,
  LineChart as LineChartIcon,
  RefreshCw,
  TrendingUp,
} from "lucide-react";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useActivityLogs } from "../hooks/useActivityLogs";
import { useDashboardAnalytics } from "../hooks/useDashboardAnalytics";
import { useStatisticalReports } from "../hooks/useStatisticalReports";
import { ToolType } from "../types/statisticalReports";
import { DatePicker, LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import dayjs from "dayjs";

// Color Palette
const DS_NAVY = "#172E4E";
const DS_GREEN = "#36D399";

const COLORS = {
  deepNavy: "#172e4d", // Dark navy blue - matches logout button
  vibrantTeal: "#1BB489",
  deepRed: "#9E0D0D",
  mediumBlue: "#3B6594",
  lightMintBg: "#F0F9F6",
  mainBackground: "#F9FBFA",
  textSecondary: "#334155",
  lightGray: "#E2E8F0",
};

const Dashboard = () => {
  const { t } = useTranslation();
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const isTablet = useMediaQuery(theme.breakpoints.between("md", "lg"));

  const [chartType, setChartType] = useState<"line" | "bar">("bar");
  // Multiple selection: Array of selected tool types (checkbox behavior)
  const [selectedToolTypes, setSelectedToolTypes] = useState<ToolType[]>([
    "risk-assessment",
    "job-safety-analysis",
    "toolbox-meeting",
    "pre-task-checklist",
    "permit-to-work",
    "hazop",
  ]);
  const [selectedCategory, setSelectedCategory] = useState<
    "deviations" | "siteMonitoring" | "casesInvestigations"
  >("deviations");

  // Date range state for analytics (Deviations, Site Monitoring, Cases Investigations)
  const [analyticsDateRangeAnchor, setAnalyticsDateRangeAnchor] =
    useState<null | HTMLElement>(null);
  const [analyticsStartDate, setAnalyticsStartDate] = useState<string>("");
  const [analyticsEndDate, setAnalyticsEndDate] = useState<string>("");
  const [tempAnalyticsStartDate, setTempAnalyticsStartDate] =
    useState<string>("");
  const [tempAnalyticsEndDate, setTempAnalyticsEndDate] = useState<string>("");

  const analyticsDateRangeOpen = Boolean(analyticsDateRangeAnchor);

  // Date range state for statistical reports
  const [dateRangeAnchor, setDateRangeAnchor] = useState<null | HTMLElement>(
    null,
  );
  const [startDate, setStartDate] = useState<string>("");
  const [endDate, setEndDate] = useState<string>("");
  const [tempStartDate, setTempStartDate] = useState<string>("");
  const [tempEndDate, setTempEndDate] = useState<string>("");

  const dateRangeOpen = Boolean(dateRangeAnchor);

  // Get active project ID - you may need to adjust this based on your app's state management
  // For now, we'll try to get it from localStorage or use a default
  const getActiveProjectId = (): number | null => {
    try {
      const activeProject = localStorage.getItem("activeProject");
      if (activeProject) {
        const parsed = JSON.parse(activeProject);
        return parsed?.id || null;
      }
    } catch (error) {
      console.error("Error parsing active project:", error);
    }
    return null;
  };

  const activeProjectId = getActiveProjectId();
  const token = localStorage.getItem("token");

  // Fetch dashboard analytics with the custom hook
  const {
    data: dashboardData,
    isLoading,
    isError,
    error,
    refetch,
    isRefetching,
  } = useDashboardAnalytics({
    projectId: activeProjectId,
    token: token,
    startDate: analyticsStartDate || undefined,
    endDate: analyticsEndDate || undefined,
    enabled: !!activeProjectId && !!token,
    retry: true,
    maxRetries: 3,
    onError: (err) => {
      console.error("Dashboard error:", err.message);
    },
  });

  // Fetch statistical reports with the custom hook
  const {
    data: statisticalData,
    isLoading: isLoadingStats,
    isError: isErrorStats,
    error: errorStats,
    refetch: refetchStats,
    isRefetching: isRefetchingStats,
  } = useStatisticalReports({
    projectId: activeProjectId,
    token: token,
    toolTypes: selectedToolTypes, // Array of tool types (multiple selection)
    startDate: startDate || undefined,
    endDate: endDate || undefined,
    enabled: !!activeProjectId && !!token && selectedToolTypes.length > 0,
    retry: true,
    maxRetries: 3,
    onError: (err) => {
      console.error("Statistical reports error:", err.message);
    },
  });

  // Fetch activity logs (last updates) - ONLY FOR SUPER ADMINS
  const isSuperAdmin = useMemo(() => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return false;
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.role === "super-admin";
    } catch {
      return false;
    }
  }, [token]);

  const {
    data: activityData,
    isLoading: isLoadingActivities,
    isError: isErrorActivities,
    error: errorActivities,
    refetch: refetchActivities,
    isRefetching: isRefetchingActivities,
  } = useActivityLogs({
    token: token,
    limit: 10,
    days: 7,
    enabled: !!token && isSuperAdmin, // Only fetch if super admin
    retry: true,
    maxRetries: 3,
    refetchInterval: 60000, // Auto-refresh every 60 seconds
    onError: (err) => {
      console.error("Activity logs error:", err.message);
    },
  });

  // Use real data if available, otherwise show empty state
  const currentData = useMemo(() => {
    if (!dashboardData) {
      return null;
    }

    switch (selectedCategory) {
      case "deviations":
        return dashboardData.deviations;
      case "siteMonitoring":
        return dashboardData.siteMonitoring;
      case "casesInvestigations":
        return dashboardData.casesInvestigations;
      default:
        return dashboardData.deviations;
    }
  }, [dashboardData, selectedCategory]);

  // Get the other two categories for the side cards
  const sideCardData = useMemo(() => {
    if (!dashboardData) {
      return null;
    }

    switch (selectedCategory) {
      case "deviations":
        return {
          first: dashboardData.siteMonitoring as any,
          second: dashboardData.casesInvestigations as any,
        };
      case "siteMonitoring":
        return {
          first: dashboardData.deviations as any,
          second: dashboardData.casesInvestigations as any,
        };
      case "casesInvestigations":
        return {
          first: dashboardData.deviations as any,
          second: dashboardData.siteMonitoring as any,
        };
      default:
        return {
          first: dashboardData.siteMonitoring as any,
          second: dashboardData.casesInvestigations as any,
        };
    }
  }, [dashboardData, selectedCategory]);

  // Add color to data for pie chart
  const pieChartData = useMemo(() => {
    if (!currentData) return [];
    
    const colors = [
      COLORS.deepNavy,
      COLORS.vibrantTeal,
      "#D1D5DB",
      COLORS.mediumBlue,
    ];
    return currentData.data.map((item, index) => ({
      ...item,
      color: colors[index % colors.length],
      count: "count" in item ? item.count : 0,
    }));
  }, [currentData]);

  // Date range handlers for analytics
  const handleAnalyticsDateRangeClick = (
    event: React.MouseEvent<HTMLElement>,
  ) => {
    setAnalyticsDateRangeAnchor(event.currentTarget);
    setTempAnalyticsStartDate(analyticsStartDate);
    setTempAnalyticsEndDate(analyticsEndDate);
  };

  const handleAnalyticsDateRangeClose = () => {
    setAnalyticsDateRangeAnchor(null);
  };

  const handleApplyAnalyticsDateRange = () => {
    setAnalyticsStartDate(tempAnalyticsStartDate);
    setAnalyticsEndDate(tempAnalyticsEndDate);
    setAnalyticsDateRangeAnchor(null);
  };

  const handleClearAnalyticsDateRange = () => {
    setAnalyticsStartDate("");
    setAnalyticsEndDate("");
    setTempAnalyticsStartDate("");
    setTempAnalyticsEndDate("");
    setAnalyticsDateRangeAnchor(null);
  };

  // Format date range for display (analytics)
  const formatAnalyticsDateRangeDisplay = () => {
    if (!analyticsStartDate && !analyticsEndDate) {
      return t("Select Date Range");
    }

    const formatDate = (dateStr: string) => {
      if (!dateStr) return "";
      const date = new Date(dateStr);
      const day = String(date.getDate()).padStart(2, "0");
      const month = date.toLocaleString("en", { month: "short" }).toLowerCase();
      return `${day} ${month}`;
    };

    if (analyticsStartDate && analyticsEndDate) {
      return `${formatDate(analyticsStartDate)} - ${formatDate(analyticsEndDate)}`;
    } else if (analyticsStartDate) {
      return `From ${formatDate(analyticsStartDate)}`;
    } else if (analyticsEndDate) {
      return `Until ${formatDate(analyticsEndDate)}`;
    }

    return t("Select Date Range");
  };

  // Date range handlers for statistical reports
  const handleDateRangeClick = (event: React.MouseEvent<HTMLElement>) => {
    setDateRangeAnchor(event.currentTarget);
    setTempStartDate(startDate);
    setTempEndDate(endDate);
  };

  const handleDateRangeClose = () => {
    setDateRangeAnchor(null);
  };

  const handleApplyDateRange = () => {
    setStartDate(tempStartDate);
    setEndDate(tempEndDate);
    setDateRangeAnchor(null);
  };

  const handleClearDateRange = () => {
    setStartDate("");
    setEndDate("");
    setTempStartDate("");
    setTempEndDate("");
    setDateRangeAnchor(null);
  };

  // Format date range for display (statistical reports)
  const formatDateRangeDisplay = () => {
    if (!startDate && !endDate) {
      return t("Select Date Range");
    }

    const formatDate = (dateStr: string) => {
      if (!dateStr) return "";
      const date = new Date(dateStr);
      const day = String(date.getDate()).padStart(2, "0");
      const month = date.toLocaleString("en", { month: "short" }).toLowerCase();
      return `${day} ${month}`;
    };

    if (startDate && endDate) {
      return `${formatDate(startDate)} - ${formatDate(endDate)}`;
    } else if (startDate) {
      return `From ${formatDate(startDate)}`;
    } else if (endDate) {
      return `Until ${formatDate(endDate)}`;
    }

    return t("Select Date Range");
  };

  // Custom tooltip for line chart
  const CustomLineChartTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      // Get the day from the first payload
      const day = payload[0]?.payload?.day || "";

      // Get current month and year
      const now = new Date();
      const currentMonth = now.toLocaleString("en", { month: "short" });
      const currentYear = now.getFullYear();

      return (
        <Box
          sx={{
            backgroundColor: COLORS.deepNavy,
            padding: "16px 20px",
            borderRadius: "12px",
            color: "white",
            minWidth: 200,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        >
          {/* Date Header */}
          <Typography
            sx={{ fontSize: 18, fontWeight: 700, mb: 2, color: "white" }}
          >
            {day} {currentMonth} {currentYear}
          </Typography>

          {/* This month */}
          {payload[0] && (
            <Box
              sx={{ display: "flex", alignItems: "center", gap: 1.5, mb: 1.5 }}
            >
              <Box
                sx={{
                  width: 4,
                  height: 24,
                  backgroundColor: COLORS.vibrantTeal,
                  borderRadius: 1,
                }}
              />
              <Typography sx={{ fontSize: 14, color: "#94A3B8", flex: 1 }}>
                {t("This month")}
              </Typography>
              <Typography
                sx={{ fontSize: 16, fontWeight: 600, color: "white" }}
              >
                {payload[0].value}
              </Typography>
            </Box>
          )}

          {/* Last month */}
          {payload[1] && (
            <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
              <Box
                sx={{
                  width: 4,
                  height: 24,
                  backgroundColor: COLORS.deepRed,
                  borderRadius: 1,
                }}
              />
              <Typography sx={{ fontSize: 14, color: "#94A3B8", flex: 1 }}>
                Last month
              </Typography>
              <Typography
                sx={{ fontSize: 16, fontWeight: 600, color: "white" }}
              >
                {payload[1].value}
              </Typography>
            </Box>
          )}
        </Box>
      );
    }
    return null;
  };

  // Custom tooltip for bar chart
  const CustomBarChartTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      const day = payload[0]?.payload?.day || "";
      const hours = payload[0]?.value || 0;

      // Get current month and year
      const now = new Date();
      const currentMonth = now.toLocaleString("en", { month: "short" });
      const currentYear = now.getFullYear();

      return (
        <Box
          sx={{
            backgroundColor: COLORS.deepNavy,
            padding: "16px 20px",
            borderRadius: "12px",
            color: "white",
            minWidth: 200,
            boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
          }}
        >
          {/* Date Header */}
          <Typography
            sx={{ fontSize: 18, fontWeight: 700, mb: 2, color: "white" }}
          >
            {day} {currentMonth} {currentYear}
          </Typography>

          {/* Hours */}
          <Box sx={{ display: "flex", alignItems: "center", gap: 1.5 }}>
            <Box
              sx={{
                width: 4,
                height: 24,
                backgroundColor: payload[0]?.fill || COLORS.vibrantTeal,
                borderRadius: 1,
              }}
            />
            <Typography sx={{ fontSize: 14, color: "#94A3B8", flex: 1 }}>
              {t("Total Reports")}
            </Typography>
            <Typography sx={{ fontSize: 16, fontWeight: 600, color: "white" }}>
              {hours}
            </Typography>
          </Box>
        </Box>
      );
    }
    return null;
  };

  return (
    <Box
      sx={{
        backgroundColor: COLORS.mainBackground,
        minHeight: "100vh",
        p: { xs: 1.5, md: 2, lg: 3 },
      }}
    >
      {/* No Project Selected State */}
      {!activeProjectId && (
        <Box
          sx={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            minHeight: "60vh",
            flexDirection: "column",
            gap: 3,
          }}
        >
          <FileText size={80} color={COLORS.lightGray} />
          <Typography
            sx={{
              color: COLORS.deepNavy,
              fontSize: { xs: 20, md: 24 },
              fontWeight: 600,
              textAlign: "center",
            }}
          >
            {t("sds.no_project_selected")}
          </Typography>
          <Typography
            sx={{
              color: COLORS.textSecondary,
              fontSize: { xs: 14, md: 16 },
              textAlign: "center",
              maxWidth: 500,
            }}
          >
            {t("sds.no_project_selected_description")}
          </Typography>
        </Box>
      )}

      {/* Dashboard Content - Only show if project is selected */}
      {activeProjectId && (
        <>
          {/* Error Alert */}
          {isError && error && (
            <Alert
              severity="error"
              sx={{ mb: 2 }}
              action={
                <IconButton
                  color="inherit"
                  size="small"
                  onClick={() => refetch()}
                  disabled={isRefetching}
                >
                  <RefreshCw size={18} />
                </IconButton>
              }
              icon={<AlertCircle size={20} />}
            >
              {error.message}
            </Alert>
          )}

          {/* Loading State */}
          {isLoading && !dashboardData && (
            <Box
              sx={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                minHeight: "400px",
                flexDirection: "column",
                gap: 2,
              }}
            >
              <CircularProgress size={60} sx={{ color: COLORS.vibrantTeal }} />
              <Typography sx={{ color: COLORS.textSecondary, fontSize: 16 }}>
                {t("Loading dashboard analytics...")}
              </Typography>
            </Box>
          )}

          {/* Dashboard Content */}
          {(!isLoading || dashboardData) && currentData && sideCardData && (
            <>
              {/* Date Range Selector for Analytics */}
              <Box
                sx={{
                  mb: 2,
                  display: "flex",
                  justifyContent: "flex-end",
                  gap: 1.5,
                  alignItems: "center",
                }}
              >
                <Typography
                  sx={{ fontSize: { xs: 12, md: 14 }, color: COLORS.textSecondary }}
                >
                  {t("Filter by date range")}:
                </Typography>
            <Button
              endIcon={<ChevronDown size={isMobile ? 14 : 16} />}
              onClick={handleAnalyticsDateRangeClick}
              sx={{
                p: { xs: "6px 12px", md: "8px 16px" },
                borderRadius: 1,
                border: `1px solid ${COLORS.lightGray}`,
                backgroundColor: COLORS.lightMintBg,
                fontSize: { xs: 12, md: 14 },
                color: COLORS.deepNavy,
                textTransform: "none",
                minWidth: { xs: 140, md: 180 },
              }}
            >
              {formatAnalyticsDateRangeDisplay()}
            </Button>

            {/* Analytics Date Range Picker Menu */}
            <Menu
              anchorEl={analyticsDateRangeAnchor}
              open={analyticsDateRangeOpen}
              onClose={handleAnalyticsDateRangeClose}
              PaperProps={{
                sx: {
                  mt: 1,
                  p: 2,
                  minWidth: 300,
                  borderRadius: 2,
                  boxShadow: 3,
                },
              }}
            >
              <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
                <Typography
                  sx={{
                    fontSize: 16,
                    fontWeight: 600,
                    color: COLORS.deepNavy,
                    mb: 1,
                  }}
                >
                  {t("Select Date Range")}
                </Typography>

                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label={t("Start Date")}
                    value={
                      tempAnalyticsStartDate
                        ? dayjs(tempAnalyticsStartDate)
                        : null
                    }
                    onChange={(value) =>
                      value &&
                      setTempAnalyticsStartDate(value.format("YYYY-MM-DD"))
                    }
                    slotProps={{
                      textField: {
                        size: "small",
                        fullWidth: true,
                      },
                    }}
                  />
                </LocalizationProvider>
                <LocalizationProvider dateAdapter={AdapterDayjs}>
                  <DatePicker
                    label={t("End Date")}
                    value={
                      tempAnalyticsEndDate ? dayjs(tempAnalyticsEndDate) : null
                    }
                    onChange={(value) =>
                      value &&
                      setTempAnalyticsEndDate(value.format("YYYY-MM-DD"))
                    }
                    slotProps={{
                      textField: {
                        size: "small",
                        fullWidth: true,
                      },
                    }}
                  />
                </LocalizationProvider>

                <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                  <Button
                    variant="outlined"
                    onClick={handleClearAnalyticsDateRange}
                    fullWidth
                    sx={{
                      textTransform: "none",
                      color: COLORS.textSecondary,
                      borderColor: COLORS.lightGray,
                    }}
                  >
                    {t("Clear")}
                  </Button>
                  <Button
                    variant="contained"
                    onClick={handleApplyAnalyticsDateRange}
                    fullWidth
                    sx={{
                      textTransform: "none",
                      backgroundColor: COLORS.vibrantTeal,
                      "&:hover": {
                        backgroundColor: COLORS.deepNavy,
                      },
                    }}
                  >
                    {t("Apply")}
                  </Button>
                </Box>
              </Box>
            </Menu>

            {isError && (
              <IconButton
                size="small"
                onClick={() => refetch()}
                disabled={isRefetching}
                sx={{ color: COLORS.deepRed }}
              >
                <RefreshCw size={18} />
              </IconButton>
            )}
          </Box>

          {/* Top Section */}
          <Grid
            container
            spacing={{ xs: 1.5, md: 2 }}
            sx={{ mb: { xs: 2, md: 3 } }}
          >
            {/* Main Display Card */}
            <Grid item xs={12} md={isTablet ? 12 : 6} lg={8}>
              <Card
                sx={{
                  boxShadow: 1,
                  borderRadius: { xs: 1, md: 1.5 },
                  position: "relative",
                }}
              >
                {isRefetching && (
                  <Box
                    sx={{
                      position: "absolute",
                      top: 8,
                      right: 8,
                      zIndex: 10,
                    }}
                  >
                    <CircularProgress
                      size={20}
                      sx={{ color: COLORS.vibrantTeal }}
                    />
                  </Box>
                )}
                <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      gap: 1.5,
                      mb: 2.5,
                    }}
                  >
                    <TrendingUp
                      size={isMobile ? 20 : 24}
                      color={COLORS.deepNavy}
                    />
                    <Typography
                      variant="h6"
                      sx={{
                        fontSize: { xs: 16, md: 20 },
                        fontWeight: 600,
                        color: COLORS.deepNavy,
                      }}
                    >
                      {t(currentData.title)}
                    </Typography>
                  </Box>
                  <Box
                    sx={{
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      flexDirection: { xs: "column", md: "row" },
                      gap: { xs: 2.5, md: 0 },
                    }}
                  >
                    <Box
                      sx={{
                        width: { xs: 180, md: 200 },
                        height: { xs: 180, md: 200 },
                        position: "relative",
                      }}
                    >
                      <ResponsiveContainer width="100%" height="100%">
                        <PieChart>
                          <Pie
                            data={pieChartData}
                            cx="50%"
                            cy="50%"
                            innerRadius={isMobile ? 50 : 60}
                            outerRadius={isMobile ? 80 : 90}
                            dataKey="value"
                            startAngle={90}
                            endAngle={-270}
                          >
                            {pieChartData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.color} />
                            ))}
                          </Pie>
                        </PieChart>
                      </ResponsiveContainer>
                      <Box
                        sx={{
                          position: "absolute",
                          top: "50%",
                          left: "50%",
                          transform: "translate(-50%, -50%)",
                          textAlign: "center",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { xs: 36, md: 48 },
                            fontWeight: 700,
                            color: COLORS.deepNavy,
                          }}
                        >
                          {currentData.total}
                        </Typography>
                        <Typography
                          sx={{
                            fontSize: { xs: 10, md: 12 },
                            color: COLORS.vibrantTeal,
                          }}
                        >
                          {t("this month")}
                        </Typography>
                      </Box>
                    </Box>
                    <Box sx={{ flex: 1, pl: { xs: 0, md: 4 }, width: "100%" }}>
                      {pieChartData.map((item, index) => (
                        <Box
                          key={index}
                          sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mb: 1.5,
                          }}
                        >
                          <Box
                            sx={{
                              width: 12,
                              height: 12,
                              borderRadius: 0.25,
                              backgroundColor: item.color,
                            }}
                          />
                          <Typography
                            sx={{
                              fontSize: { xs: 12, md: 14 },
                              color: COLORS.textSecondary,
                            }}
                          >
                            {item.name}
                          </Typography>
                          <Typography
                            sx={{
                              fontSize: { xs: 12, md: 14 },
                              fontWeight: 600,
                              ml: "auto",
                            }}
                          >
                            {item.value}%
                          </Typography>
                          {item.count > 0 && (
                            <Typography
                              sx={{
                                fontSize: { xs: 10, md: 12 },
                                color: COLORS.textSecondary,
                              }}
                            >
                              ({item.count})
                            </Typography>
                          )}
                        </Box>
                      ))}
                      <Box
                        sx={{
                          mt: 2.5,
                          pt: 2,
                          borderTop: `1px solid ${COLORS.lightGray}`,
                          display: "flex",
                          alignItems: "center",
                          gap: 1,
                          flexWrap: "wrap",
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { xs: 12, md: 14 },
                            color: COLORS.textSecondary,
                          }}
                        >
                          {currentData.percentageChange >= 0
                            ? t("Increased")
                            : t("Decreased")}{" "}
                          {t("from last month")}
                        </Typography>
                        <TrendingUp
                          size={16}
                          color={
                            currentData.percentageChange >= 0
                              ? COLORS.vibrantTeal
                              : COLORS.deepRed
                          }
                        />
                        <Typography
                          sx={{
                            fontSize: { xs: 12, md: 14 },
                            fontWeight: 600,
                            color:
                              currentData.percentageChange >= 0
                                ? COLORS.vibrantTeal
                                : COLORS.deepRed,
                          }}
                        >
                          {currentData.percentageChange >= 0 ? "+" : ""}
                          {currentData.percentageChange}%
                        </Typography>
                      </Box>
                    </Box>
                  </Box>
                </CardContent>
              </Card>
            </Grid>

            {/* Middle Column - Two Stacked Cards */}
            <Grid item xs={12} md={6} lg={4}>
              <Box
                sx={{
                  display: "flex",
                  flexDirection: "column",
                  gap: { xs: 1.5, md: 2 },
                }}
              >
                {/* First Side Card */}
                <Card
                  onClick={() =>
                    setSelectedCategory(
                      selectedCategory === "siteMonitoring"
                        ? "deviations"
                        : selectedCategory === "deviations"
                          ? "siteMonitoring"
                          : "deviations",
                    )
                  }
                  sx={{
                    boxShadow:
                      (selectedCategory === "siteMonitoring" &&
                        sideCardData.first.title === "Site Monitoring") ||
                      (selectedCategory === "deviations" &&
                        sideCardData.first.title === "Deviations")
                        ? `0 0 0 3px ${COLORS.vibrantTeal}`
                        : 1,
                    borderRadius: { xs: 1, md: 1.5 },
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    "&:hover": { transform: "translateY(-2px)", boxShadow: 3 },
                  }}
                >
                  <CardContent
                    sx={{ p: { xs: 2, md: 3 }, position: "relative" }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        display: "flex",
                        gap: 1,
                      }}
                    >
                      <Box
                        sx={{
                          width: { xs: 28, md: 32 },
                          height: { xs: 28, md: 32 },
                          borderRadius: 1,
                          backgroundColor: COLORS.lightMintBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <Eye
                          size={isMobile ? 16 : 18}
                          color={COLORS.vibrantTeal}
                        />
                      </Box>
                      <Box
                        sx={{
                          width: { xs: 28, md: 32 },
                          height: { xs: 28, md: 32 },
                          borderRadius: 1,
                          backgroundColor: COLORS.lightMintBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <TrendingUp
                          size={isMobile ? 16 : 18}
                          color={COLORS.vibrantTeal}
                        />
                      </Box>
                    </Box>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontSize: { xs: 14, md: 16 },
                        fontWeight: 600,
                        color: COLORS.textSecondary,
                        mb: 1.5,
                      }}
                    >
                      {t(sideCardData.first.title)}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { xs: 36, md: 48 },
                        fontWeight: 700,
                        color: COLORS.deepNavy,
                      }}
                    >
                      {"count" in sideCardData.first
                        ? sideCardData.first.count
                        : sideCardData.first.total}
                    </Typography>
                  </CardContent>
                </Card>
                {/* Second Side Card */}
                <Card
                  onClick={() =>
                    setSelectedCategory(
                      selectedCategory === "casesInvestigations"
                        ? "deviations"
                        : "casesInvestigations",
                    )
                  }
                  sx={{
                    boxShadow:
                      selectedCategory === "casesInvestigations"
                        ? `0 0 0 3px ${COLORS.vibrantTeal}`
                        : 1,
                    borderRadius: { xs: 1, md: 1.5 },
                    cursor: "pointer",
                    transition: "all 0.3s ease",
                    "&:hover": { transform: "translateY(-2px)", boxShadow: 3 },
                  }}
                >
                  <CardContent
                    sx={{ p: { xs: 2, md: 3 }, position: "relative" }}
                  >
                    <Box
                      sx={{
                        position: "absolute",
                        top: 16,
                        right: 16,
                        display: "flex",
                        gap: 1,
                      }}
                    >
                      <Box
                        sx={{
                          width: { xs: 28, md: 32 },
                          height: { xs: 28, md: 32 },
                          borderRadius: 1,
                          backgroundColor: COLORS.lightMintBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <FileText
                          size={isMobile ? 16 : 18}
                          color={COLORS.vibrantTeal}
                        />
                      </Box>
                      <Box
                        sx={{
                          width: { xs: 28, md: 32 },
                          height: { xs: 28, md: 32 },
                          borderRadius: 1,
                          backgroundColor: COLORS.lightMintBg,
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                        }}
                      >
                        <TrendingUp
                          size={isMobile ? 16 : 18}
                          color={COLORS.vibrantTeal}
                        />
                      </Box>
                    </Box>
                    <Typography
                      variant="subtitle1"
                      sx={{
                        fontSize: { xs: 14, md: 16 },
                        fontWeight: 600,
                        color: COLORS.textSecondary,
                        mb: 1.5,
                      }}
                    >
                      {t(sideCardData.second.title)}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { xs: 36, md: 48 },
                        fontWeight: 700,
                        color: COLORS.deepNavy,
                        mb: 1,
                      }}
                    >
                      {"count" in sideCardData.second
                        ? sideCardData.second.count
                        : sideCardData.second.total}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { xs: 12, md: 14 },
                        color: COLORS.textSecondary,
                      }}
                    >
                      {sideCardData.second.percentageChange >= 0
                        ? t("Increased")
                        : t("Decreased")}{" "}
                      {t("from last month")}
                    </Typography>
                  </CardContent>
                </Card>
              </Box>
            </Grid>
          </Grid>

          {/* EHS module summary cards */}
          {dashboardData && (
            <Grid
              container
              spacing={{ xs: 1.5, md: 2 }}
              sx={{ mb: { xs: 2, md: 3 } }}
            >
              {(
                [
                  {
                    key: "ptw",
                    title: t("Permit to Work"),
                    stat: dashboardData.permitToWork,
                    icon: (
                      <AssignmentRounded sx={{ color: DS_NAVY, fontSize: 28 }} />
                    ),
                    border: DS_NAVY,
                  },
                  {
                    key: "hazop",
                    title: t("HAZOP/HAZID"),
                    stat: dashboardData.hazop,
                    icon: (
                      <ScienceRounded sx={{ color: DS_GREEN, fontSize: 28 }} />
                    ),
                    border: DS_GREEN,
                  },
                  {
                    key: "ra",
                    title: t("Risk Assessment"),
                    stat: dashboardData.riskAssessment,
                    icon: (
                      <AssessmentRounded
                        sx={{ color: COLORS.vibrantTeal, fontSize: 28 }}
                      />
                    ),
                    border: COLORS.vibrantTeal,
                  },
                  {
                    key: "jsa",
                    title: t("JSA"),
                    stat: dashboardData.jsa,
                    icon: (
                      <ConstructionRounded
                        sx={{ color: COLORS.mediumBlue, fontSize: 28 }}
                      />
                    ),
                    border: COLORS.mediumBlue,
                  },
                  {
                    key: "tb",
                    title: t("Toolbox talk"),
                    stat: dashboardData.toolboxTalk,
                    icon: (
                      <ForumRounded
                        sx={{ color: COLORS.mediumBlue, fontSize: 28 }}
                      />
                    ),
                    border: COLORS.mediumBlue,
                  },
                  {
                    key: "cl",
                    title: t("Checklist"),
                    stat: dashboardData.checklist,
                    icon: (
                      <FactCheckRounded
                        sx={{ color: COLORS.deepRed, fontSize: 28 }}
                      />
                    ),
                    border: COLORS.deepRed,
                  },
                ] as const
              ).map((item) => (
                <Grid item xs={6} sm={4} md={2} key={item.key}>
                  <Card
                    sx={{
                      boxShadow: 1,
                      borderRadius: { xs: 1, md: 1.5 },
                      borderTop: `4px solid ${item.border}`,
                      height: "100%",
                    }}
                  >
                    <CardContent sx={{ p: { xs: 1.5, md: 2 } }}>
                      <Box
                        sx={{
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "space-between",
                          mb: 1,
                        }}
                      >
                        <Typography
                          variant="subtitle2"
                          sx={{
                            fontSize: { xs: 11, md: 13 },
                            fontWeight: 600,
                            color: COLORS.textSecondary,
                            pr: 0.5,
                          }}
                        >
                          {item.title}
                        </Typography>
                        {item.icon}
                      </Box>
                      <Typography
                        sx={{
                          fontSize: { xs: 28, md: 34 },
                          fontWeight: 700,
                          color: DS_NAVY,
                        }}
                      >
                        {item.stat.total}
                      </Typography>
                      <Typography
                        variant="caption"
                        sx={{ color: COLORS.textSecondary }}
                      >
                        {item.stat.percentageChange >= 0 ? t("Increased") : t("Decreased")}{" "}
                        {Math.abs(item.stat.percentageChange)}% {t("from last month")}
                      </Typography>
                    </CardContent>
                  </Card>
                </Grid>
              ))}
            </Grid>
          )}

          {/* Statistical Reports Section */}
          <Card
            sx={{
              boxShadow: 1,
              borderRadius: { xs: 1, md: 1.5 },
              mb: { xs: 2, md: 3 },
              position: "relative",
            }}
          >
            {isRefetchingStats && (
              <Box
                sx={{
                  position: "absolute",
                  top: 16,
                  right: 16,
                  zIndex: 10,
                }}
              >
                <CircularProgress
                  size={20}
                  sx={{ color: COLORS.vibrantTeal }}
                />
              </Box>
            )}
            <CardContent sx={{ p: { xs: 2, md: 3 } }}>
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  mb: { xs: 2, md: 3 },
                  flexWrap: "wrap",
                  gap: 1.5,
                }}
              >
                <Typography
                  variant="h6"
                  sx={{
                    fontSize: { xs: 18, md: 24 },
                    fontWeight: 600,
                    color: COLORS.deepNavy,
                  }}
                >
                  {t("Statistical reports")}
                </Typography>
                <Box
                  sx={{
                    display: "flex",
                    gap: { xs: 1, md: 2 },
                    flexWrap: "wrap",
                    width: { xs: "100%", md: "auto" },
                  }}
                >
                  {[
                    {
                      key: "risk-assessment" as ToolType,
                      label: t("Risk Assessment"),
                    },
                    {
                      key: "job-safety-analysis" as ToolType,
                      label: t("JSA"),
                    },
                    {
                      key: "toolbox-meeting" as ToolType,
                      label: t("Toolbox talk"),
                    },
                    {
                      key: "pre-task-checklist" as ToolType,
                      label: t("Checklist"),
                    },
                    {
                      key: "permit-to-work" as ToolType,
                      label: t("Permit to Work"),
                    },
                    {
                      key: "hazop" as ToolType,
                      label: t("HAZOP/HAZID"),
                    },
                  ].map((filter, index) => (
                    <FormControlLabel
                      key={`${filter.key}-${index}`}
                      control={
                        <Checkbox
                          checked={selectedToolTypes.includes(filter.key)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedToolTypes([
                                ...selectedToolTypes,
                                filter.key,
                              ]);
                            } else {
                              setSelectedToolTypes(
                                selectedToolTypes.filter(
                                  (t) => t !== filter.key,
                                ),
                              );
                            }
                          }}
                          size="small"
                          sx={{
                            color: COLORS.vibrantTeal,
                            "&.Mui-checked": {
                              color: COLORS.vibrantTeal,
                            },
                          }}
                        />
                      }
                      label={
                        <Typography
                          sx={{
                            fontSize: { xs: 12, md: 14 },
                            color: COLORS.textSecondary,
                          }}
                        >
                          {filter.label}
                        </Typography>
                      }
                    />
                  ))}
                </Box>
                <Box
                  sx={{
                    display: "flex",
                    gap: 1.5,
                    alignItems: "center",
                    width: { xs: "100%", md: "auto" },
                    justifyContent: { xs: "space-between", md: "flex-start" },
                  }}
                >
                  <ButtonGroup
                    sx={{
                      backgroundColor: COLORS.lightMintBg,
                      borderRadius: 1,
                    }}
                  >
                    <Button
                      onClick={() => setChartType("line")}
                      sx={{
                        p: { xs: "6px 10px", md: "8px 12px" },
                        minWidth: "auto",
                        backgroundColor:
                          chartType === "line" ? "white" : "transparent",
                        boxShadow: chartType === "line" ? 1 : 0,
                        "&:hover": {
                          backgroundColor:
                            chartType === "line" ? "white" : "rgba(0,0,0,0.04)",
                        },
                      }}
                    >
                      <LineChartIcon
                        size={isMobile ? 16 : 20}
                        color={COLORS.deepNavy}
                      />
                    </Button>
                    <Button
                      onClick={() => setChartType("bar")}
                      sx={{
                        p: { xs: "6px 10px", md: "8px 12px" },
                        minWidth: "auto",
                        backgroundColor:
                          chartType === "bar" ? "white" : "transparent",
                        boxShadow: chartType === "bar" ? 1 : 0,
                        "&:hover": {
                          backgroundColor:
                            chartType === "bar" ? "white" : "rgba(0,0,0,0.04)",
                        },
                      }}
                    >
                      <BarChart3
                        size={isMobile ? 16 : 20}
                        color={COLORS.deepNavy}
                      />
                    </Button>
                  </ButtonGroup>
                  <Button
                    endIcon={<ChevronDown size={isMobile ? 14 : 16} />}
                    onClick={handleDateRangeClick}
                    sx={{
                      p: { xs: "6px 12px", md: "8px 16px" },
                      borderRadius: 1,
                      border: `1px solid ${COLORS.lightGray}`,
                      backgroundColor: COLORS.lightMintBg,
                      fontSize: { xs: 12, md: 14 },
                      color: COLORS.deepNavy,
                      textTransform: "none",
                      minWidth: { xs: 140, md: 180 },
                    }}
                  >
                    {formatDateRangeDisplay()}
                  </Button>

                  {/* Date Range Picker Menu */}
                  <Menu
                    anchorEl={dateRangeAnchor}
                    open={dateRangeOpen}
                    onClose={handleDateRangeClose}
                    PaperProps={{
                      sx: {
                        mt: 1,
                        p: 2,
                        minWidth: 300,
                        borderRadius: 2,
                        boxShadow: 3,
                      },
                    }}
                  >
                    <Box
                      sx={{ display: "flex", flexDirection: "column", gap: 2 }}
                    >
                      <Typography
                        sx={{
                          fontSize: 16,
                          fontWeight: 600,
                          color: COLORS.deepNavy,
                          mb: 1,
                        }}
                      >
                        {t("Select Date Range")}
                      </Typography>

                      <TextField
                        label={t("Start Date")}
                        type="date"
                        value={tempStartDate}
                        onChange={(e) => setTempStartDate(e.target.value)}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        size="small"
                      />

                      <TextField
                        label={t("End Date")}
                        type="date"
                        value={tempEndDate}
                        onChange={(e) => setTempEndDate(e.target.value)}
                        InputLabelProps={{ shrink: true }}
                        fullWidth
                        size="small"
                        inputProps={{
                          min: tempStartDate || undefined,
                        }}
                      />

                      <Box sx={{ display: "flex", gap: 1, mt: 1 }}>
                        <Button
                          variant="outlined"
                          onClick={handleClearDateRange}
                          fullWidth
                          sx={{
                            textTransform: "none",
                            color: COLORS.textSecondary,
                            borderColor: COLORS.lightGray,
                          }}
                        >
                          {t("Clear")}
                        </Button>
                        <Button
                          variant="contained"
                          onClick={handleApplyDateRange}
                          fullWidth
                          sx={{
                            textTransform: "none",
                            backgroundColor: COLORS.vibrantTeal,
                            "&:hover": {
                              backgroundColor: COLORS.deepNavy,
                            },
                          }}
                        >
                          {t("Apply")}
                        </Button>
                      </Box>
                    </Box>
                  </Menu>
                  {isErrorStats && (
                    <IconButton
                      size="small"
                      onClick={() => refetchStats()}
                      disabled={isRefetchingStats}
                      sx={{ color: COLORS.deepRed }}
                    >
                      <RefreshCw size={18} />
                    </IconButton>
                  )}
                </Box>
              </Box>

              {/* Error Alert for Statistical Reports */}
              {isErrorStats && errorStats && (
                <Alert
                  severity="error"
                  sx={{ mb: 2 }}
                  icon={<AlertCircle size={20} />}
                >
                  {errorStats.message}
                </Alert>
              )}

              {/* Loading State for Statistical Reports */}
              {isLoadingStats && !statisticalData && (
                <Box
                  sx={{
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    minHeight: "350px",
                  }}
                >
                  <CircularProgress
                    size={40}
                    sx={{ color: COLORS.vibrantTeal }}
                  />
                </Box>
              )}

              {/* Chart Display */}
              {(!isLoadingStats || statisticalData) && statisticalData && (
                <Box
                  sx={{ height: { xs: 300, md: 350, lg: 400 }, width: "100%" }}
                >
                  {chartType === "line" ? (
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart
                        data={statisticalData?.lineChartData || []}
                        margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke={COLORS.lightGray}
                        />
                        <XAxis
                          dataKey="day"
                          stroke={COLORS.textSecondary}
                          fontSize={isMobile ? 10 : 12}
                          height={60}
                          label={
                            !isMobile
                              ? {
                                  value: t("Day Numbers"),
                                  position: "insideBottom",
                                  offset: -5,
                                }
                              : undefined
                          }
                        />
                        <YAxis
                          stroke={COLORS.textSecondary}
                          fontSize={isMobile ? 10 : 12}
                          label={
                            !isMobile
                              ? {
                                  value: t("Number of Reports"),
                                  angle: -90,
                                  position: "insideLeft",
                                }
                              : undefined
                          }
                        />
                        <Tooltip content={<CustomLineChartTooltip />} />
                        {!isMobile && (
                          <Legend
                            verticalAlign="top"
                            height={36}
                            wrapperStyle={{ paddingBottom: "10px" }}
                          />
                        )}
                        {/* Dynamically render lines for each selected tool type */}
                        {statisticalData?.toolTypesData?.map((toolType) => (
                          <Line
                            key={toolType.type}
                            type="monotone"
                            dataKey={toolType.name}
                            stroke={toolType.color}
                            strokeWidth={isMobile ? 2 : 3}
                            dot={{ fill: toolType.color, r: isMobile ? 3 : 4 }}
                            name={t(toolType.name)}
                          />
                        ))}
                      </LineChart>
                    </ResponsiveContainer>
                  ) : (
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart
                        data={statisticalData?.barChartData || []}
                        margin={{ top: 5, right: 30, left: 20, bottom: 25 }}
                      >
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke={COLORS.lightGray}
                        />
                        <XAxis
                          dataKey="day"
                          stroke={COLORS.textSecondary}
                          fontSize={isMobile ? 10 : 12}
                          height={60}
                          label={
                            !isMobile
                              ? {
                                  value: t("Day Numbers"),
                                  position: "insideBottom",
                                  offset: -5,
                                }
                              : undefined
                          }
                        />
                        <YAxis
                          stroke={COLORS.textSecondary}
                          fontSize={isMobile ? 10 : 12}
                          label={
                            !isMobile
                              ? {
                                  value: t("Number of Reports"),
                                  angle: -90,
                                  position: "insideLeft",
                                }
                              : undefined
                          }
                        />
                        <Tooltip content={<CustomBarChartTooltip />} />
                        {!isMobile && (
                          <Legend
                            verticalAlign="top"
                            height={36}
                            wrapperStyle={{ paddingBottom: "10px" }}
                          />
                        )}
                        {/* Dynamically render bars for each selected tool type */}
                        {statisticalData?.toolTypesData?.map((toolType) => (
                          <Bar
                            key={toolType.type}
                            dataKey={toolType.name}
                            fill={toolType.color}
                            radius={[8, 8, 0, 0]}
                            barSize={isMobile ? 40 : 60}
                          />
                        ))}
                      </BarChart>
                    </ResponsiveContainer>
                  )}
                </Box>
              )}

              {/* Summary Statistics */}
              {statisticalData && statisticalData.summary && (
                <Box
                  sx={{
                    mt: 2,
                    pt: 2,
                    borderTop: `1px solid ${COLORS.lightGray}`,
                    display: "flex",
                    gap: 3,
                    flexWrap: "wrap",
                  }}
                >
                  <Box>
                    <Typography
                      sx={{
                        fontSize: { xs: 11, md: 12 },
                        color: COLORS.textSecondary,
                      }}
                    >
                      {t("Total Tools")}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { xs: 16, md: 18 },
                        fontWeight: 600,
                        color: COLORS.deepNavy,
                      }}
                    >
                      {statisticalData.summary.totalTools}
                    </Typography>
                  </Box>
                  <Box>
                    <Typography
                      sx={{
                        fontSize: { xs: 11, md: 12 },
                        color: COLORS.textSecondary,
                      }}
                    >
                      {t("Total Reports")}
                    </Typography>
                    <Typography
                      sx={{
                        fontSize: { xs: 16, md: 18 },
                        fontWeight: 600,
                        color: COLORS.vibrantTeal,
                      }}
                    >
                      {statisticalData.summary.totalReports}
                    </Typography>
                  </Box>
                </Box>
              )}
            </CardContent>
          </Card>

          {/* Last Updates Section - ONLY FOR SUPER ADMINS */}
          {isSuperAdmin && (
            <Card
              sx={{
                boxShadow: 1,
                borderRadius: { xs: 1, md: 1.5 },
                position: "relative",
              }}
            >
              {isRefetchingActivities && (
                <Box
                  sx={{
                    position: "absolute",
                    top: 16,
                    right: 16,
                    zIndex: 10,
                  }}
                >
                  <CircularProgress
                    size={20}
                    sx={{ color: COLORS.vibrantTeal }}
                  />
                </Box>
              )}
              <CardContent sx={{ p: { xs: 2, md: 3 } }}>
                <Box
                  sx={{
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                    mb: 3,
                  }}
                >
                  <Box
                    sx={{
                      width: 40,
                      height: 40,
                      borderRadius: "50%",
                      backgroundColor: COLORS.deepNavy,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <TrendingUp size={20} color="white" />
                  </Box>
                  <Typography
                    variant="h6"
                    sx={{
                      fontSize: { xs: 18, md: 20 },
                      fontWeight: 600,
                      color: COLORS.deepNavy,
                    }}
                  >
                    {t("Last Updates") || "Last Updates"}
                  </Typography>
                  {isErrorActivities && (
                    <IconButton
                      size="small"
                      onClick={() => refetchActivities()}
                      disabled={isRefetchingActivities}
                      sx={{ ml: "auto", color: COLORS.deepRed }}
                    >
                      <RefreshCw size={18} />
                    </IconButton>
                  )}
                </Box>

                {/* Error Alert */}
                {isErrorActivities && errorActivities && (
                  <Alert
                    severity="error"
                    sx={{ mb: 2 }}
                    icon={<AlertCircle size={20} />}
                  >
                    {errorActivities.message}
                  </Alert>
                )}

                {/* Loading State */}
                {isLoadingActivities && !activityData && (
                  <Box
                    sx={{
                      display: "flex",
                      justifyContent: "center",
                      alignItems: "center",
                      minHeight: "200px",
                      flexDirection: "column",
                      gap: 2,
                    }}
                  >
                    <CircularProgress
                      size={40}
                      sx={{ color: COLORS.vibrantTeal }}
                    />
                    <Typography
                      sx={{ color: COLORS.textSecondary, fontSize: 14 }}
                    >
                      {t("Loading activities...")}
                    </Typography>
                  </Box>
                )}

                {/* Activities List */}
                {(!isLoadingActivities || activityData) &&
                  activityData &&
                  activityData.activities.length > 0 && (
                    <>
                      <Box sx={{ maxHeight: 600, overflowY: "auto" }}>
                        {activityData.activities.map((activity, index) => (
                          <Box
                            key={activity.id}
                            sx={{
                              display: "flex",
                              gap: 2,
                              mb: 3,
                              pb: 3,
                              borderBottom:
                                index !== activityData.activities.length - 1
                                  ? `1px solid ${COLORS.lightGray}`
                                  : "none",
                            }}
                          >
                            <Box sx={{ position: "relative" }}>
                              <Avatar
                                sx={{
                                  width: 48,
                                  height: 48,
                                  backgroundColor: COLORS.lightMintBg,
                                  color: COLORS.deepNavy,
                                  fontWeight: 600,
                                  fontSize: 18,
                                }}
                              >
                                {activity.avatar}
                              </Avatar>
                              {activity.badge && (
                                <Box
                                  sx={{
                                    position: "absolute",
                                    bottom: -4,
                                    right: -4,
                                    px: 1,
                                    py: 0.5,
                                    borderRadius: 1,
                                    backgroundColor: 
                                      activity.badge === "New Report" 
                                        ? COLORS.vibrantTeal 
                                        : activity.badge === "Status Change"
                                        ? COLORS.mediumBlue
                                        : activity.badge === "Assignment"
                                        ? COLORS.vibrantTeal // Green for assignments
                                        : COLORS.deepRed,
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "white",
                                    fontWeight: 600,
                                    fontSize: 9,
                                    border: "2px solid white",
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  {activity.badge === "New Report" ? "N" : 
                                   activity.badge === "Status Change" ? "S" : 
                                   activity.badge === "Assignment" ? "A" : "E"}
                                </Box>
                              )}
                            </Box>

                            <Box sx={{ flex: 1 }}>
                              <Box
                                sx={{
                                  display: "flex",
                                  justifyContent: "space-between",
                                  alignItems: "flex-start",
                                  mb: 0.5,
                                  gap: 1,
                                }}
                              >
                                <Typography
                                  sx={{
                                    fontSize: { xs: 14, md: 16 },
                                    fontWeight: 600,
                                    color: COLORS.deepNavy,
                                  }}
                                >
                                  {activity.username}
                                </Typography>
                                <Typography
                                  sx={{
                                    fontSize: { xs: 11, md: 12 },
                                    color: COLORS.textSecondary,
                                    whiteSpace: "nowrap",
                                  }}
                                >
                                  {new Date(activity.timestamp).toLocaleTimeString([], { 
                                    hour: '2-digit', 
                                    minute: '2-digit',
                                    hour12: true 
                                  })}
                                </Typography>
                              </Box>
                              
                              <Typography
                                sx={{
                                  fontSize: { xs: 11, md: 12 },
                                  color: COLORS.vibrantTeal,
                                  mb: 0.5,
                                  fontWeight: 500,
                                }}
                              >
                                {activity.moduleType} ({activity.projectName})
                              </Typography>
                              
                              <Typography
                                sx={{
                                  fontSize: { xs: 13, md: 14 },
                                  color: COLORS.textSecondary,
                                  lineHeight: 1.5,
                                  mb: activity.statusChange ? 1 : 0,
                                }}
                              >
                                {activity.actionDescription}
                              </Typography>

                              {/* Status Change Display */}
                              {activity.statusChange && (
                                <Box
                                  sx={{
                                    display: "flex",
                                    alignItems: "center",
                                    gap: 1,
                                    mt: 1,
                                    p: 1.5,
                                    backgroundColor: COLORS.lightMintBg,
                                    borderRadius: 1,
                                    border: `1px solid ${COLORS.lightGray}`,
                                  }}
                                >
                                  <Typography
                                    sx={{
                                      fontSize: { xs: 12, md: 13 },
                                      color: COLORS.textSecondary,
                                      fontWeight: 500,
                                    }}
                                  >
                                    Status changed:
                                  </Typography>
                                  <Box
                                    sx={{
                                      px: 1.5,
                                      py: 0.5,
                                      backgroundColor: "white",
                                      borderRadius: 0.5,
                                      border: `1px solid ${COLORS.lightGray}`,
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontSize: { xs: 11, md: 12 },
                                        color: COLORS.deepNavy,
                                        fontWeight: 600,
                                      }}
                                    >
                                      {activity.statusChange.from}
                                    </Typography>
                                  </Box>
                                  <Typography
                                    sx={{
                                      fontSize: { xs: 12, md: 13 },
                                      color: COLORS.textSecondary,
                                    }}
                                  >
                                    →
                                  </Typography>
                                  <Box
                                    sx={{
                                      px: 1.5,
                                      py: 0.5,
                                      backgroundColor: COLORS.vibrantTeal,
                                      borderRadius: 0.5,
                                    }}
                                  >
                                    <Typography
                                      sx={{
                                        fontSize: { xs: 11, md: 12 },
                                        color: "white",
                                        fontWeight: 600,
                                      }}
                                    >
                                      {activity.statusChange.to}
                                    </Typography>
                                  </Box>
                                </Box>
                              )}

                              {/* Date Display */}
                              <Typography
                                sx={{
                                  fontSize: { xs: 10, md: 11 },
                                  color: COLORS.textSecondary,
                                  mt: 1,
                                  fontStyle: "italic",
                                }}
                              >
                                {new Date(activity.timestamp).toLocaleDateString([], {
                                  year: 'numeric',
                                  month: '2-digit',
                                  day: '2-digit'
                                })}
                              </Typography>
                            </Box>
                          </Box>
                        ))}
                      </Box>

                      <Box
                        sx={{
                          textAlign: "center",
                          mt: 3,
                          pt: 2,
                          borderTop: `1px solid ${COLORS.lightGray}`,
                        }}
                      >
                        <Typography
                          sx={{
                            fontSize: { xs: 13, md: 14 },
                            color: COLORS.textSecondary,
                            fontWeight: 500,
                          }}
                        >
                          Showing last {activityData.summary.totalActivities} updates
                        </Typography>
                      </Box>
                    </>
                  )}

                {/* Empty State */}
                {(!isLoadingActivities || activityData) &&
                  activityData &&
                  activityData.activities.length === 0 && (
                    <Box
                      sx={{
                        display: "flex",
                        flexDirection: "column",
                        alignItems: "center",
                        justifyContent: "center",
                        minHeight: "200px",
                        gap: 2,
                      }}
                    >
                      <TrendingUp size={48} color={COLORS.lightGray} />
                      <Typography
                        sx={{ color: COLORS.textSecondary, fontSize: 16 }}
                      >
                        No recent activities
                      </Typography>
                      <Typography
                        sx={{ color: COLORS.textSecondary, fontSize: 14 }}
                      >
                        User activities will appear here
                      </Typography>
                    </Box>
                  )}
              </CardContent>
            </Card>
          )}
          </>
          )}
        </>
      )}
      {/* End of project selected content */}
    </Box>
  );
};

export default Dashboard;
