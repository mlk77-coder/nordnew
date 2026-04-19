import {
  Badge,
  Box,
  Button,
  Chip,
  CircularProgress,
  Divider,
  List,
  ListItemButton,
  Menu,
  Typography,
} from "@mui/material";
import { Bell, Circle } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useNotifications } from "../hooks/useNotifications";
import {
  markAllNotificationsAsRead,
  markNotificationAsRead,
} from "../services/notificationService";
import { Notification, NotificationStatus } from "../types/notification";

const COLORS = {
  deepNavy: "#172e4d", // Dark navy blue - matches logout button
  vibrantTeal: "#1BB489",
  deepRed: "#9E0D0D",
  mediumBlue: "#3B6594",
  lightMintBg: "#F0F9F6",
  textSecondary: "#334155",
  lightGray: "#E2E8F0",
};

interface NotificationDropdownProps {
  token: string | null;
}

const NotificationDropdown = ({ token }: NotificationDropdownProps) => {
  const [anchorEl, setAnchorEl] = useState<null | HTMLElement>(null);
  const open = Boolean(anchorEl);
  const navigate = useNavigate();

  const { data, count, isLoading, refetch, refetchCount } = useNotifications({
    token: token,
    params: { limit: 10 },
    enabled: !!token,
    refetchInterval: 30000, // Refresh every 30 seconds
  });

  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleNotificationClick = async (notification: Notification) => {
    if (!token) return;

    try {
      // Mark as read if not already read
      if (!notification.isRead) {
        await markNotificationAsRead(notification.id, token);
        await refetch();
        await refetchCount();
      }

      // Close the dropdown
      handleClose();

      // Navigate to the entity based on type
      const entityId = notification.entityId;
      let route = "";

      switch (notification.entityType) {
        case "Deviations":
          route = `/deviations/${entityId}`;
          break;
        case "Case Investigation":
          route = `/case-investigations/${entityId}`;
          break;
        case "Site Monitoring":
          route = `/site-monitoring/${entityId}`;
          break;
        case "SDS":
          route = `/sds`;
          break;
        case "Risk Assessment":
          route = `/risk-assessment/${entityId}`;
          break;
        case "Job Safety Analysis":
          route = `/job-safety-analysis/${entityId}`;
          break;
        case "Training":
          route = `/training`;
          break;
        case "Leave Request":
          route = `/employee-portal`;
          break;
        default:
          console.warn("Unknown entity type:", notification.entityType);
          route = "/";
      }

      // Navigate to the route
      navigate(route);
    } catch (error) {
      console.error("Error handling notification click:", error);
    }
  };

  const handleMarkAllAsRead = async () => {
    if (!token) return;

    try {
      console.log("Deleting all notifications...");
      await markAllNotificationsAsRead(token);
      console.log("Successfully deleted all notifications, refetching...");
      await refetch();
      await refetchCount();
      console.log("Refetch complete");
      // Close the dropdown after deleting
      handleClose();
    } catch (error) {
      console.error("Error deleting all notifications:", error);
      alert("Failed to delete all notifications. Please try again.");
    }
  };

  // const handleStatusChange = async (
  //   notificationId: number,
  //   status: NotificationStatus
  // ) => {
  //   if (!token) return;

  //   try {
  //     await updateNotificationStatus(notificationId, status, token);
  //     await refetch();
  //     await refetchCount();
  //   } catch (error) {
  //     console.error("Error updating status:", error);
  //   }
  // };

  const getStatusColor = (status: NotificationStatus) => {
    switch (status) {
      case "pending":
        return COLORS.lightGray;
      case "in-progress":
        return COLORS.mediumBlue;
      case "completed":
        return COLORS.vibrantTeal;
      case "cancelled":
        return COLORS.deepRed;
      default:
        return COLORS.lightGray;
    }
  };

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return COLORS.deepRed;
      case "high":
        return "#FF6B6B";
      case "medium":
        return COLORS.mediumBlue;
      case "low":
        return "#10B981"; // Green color for low priority
      default:
        return COLORS.lightGray;
    }
  };

  return (
    <>
      <Button
        sx={{
          color: "primary.main",
          bgcolor: "secondary.light",
          p: 1,
          minWidth: 0,
        }}
        onClick={handleClick}
      >
        <Badge
          badgeContent={count}
          color="error"
          sx={{
            "& .MuiBadge-badge": {
              backgroundColor: COLORS.deepRed,
              color: "white",
            },
          }}
        >
          <Bell size={24} />
        </Badge>
      </Button>

      <Menu
        anchorEl={anchorEl}
        open={open}
        onClose={handleClose}
        PaperProps={{
          sx: {
            mt: 1.5,
            width: "100vw",
            maxWidth: { xs: "calc(100vw - 30px)", sm: 400 },
            maxHeight: 600,
            borderRadius: 2,
            boxShadow: 3,
          },
        }}
        transformOrigin={{ horizontal: "right", vertical: "top" }}
        anchorOrigin={{ horizontal: "right", vertical: "bottom" }}
      >
        {/* Header */}
        <Box sx={{ p: 2, borderBottom: `1px solid ${COLORS.lightGray}` }}>
          <Box
            sx={{
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <Typography
              variant="h6"
              sx={{ fontSize: 18, fontWeight: 600, color: COLORS.deepNavy }}
            >
              Action Required
            </Typography>
            {data && data.notifications.length > 0 && (
              <Button
                size="small"
                onClick={handleMarkAllAsRead}
                sx={{
                  textTransform: "none",
                  color: COLORS.deepRed,
                  fontSize: 12,
                  fontWeight: 600,
                  "&:hover": {
                    backgroundColor: "rgba(158, 13, 13, 0.1)",
                  },
                }}
              >
                Clear all
              </Button>
            )}
          </Box>
        </Box>

        {/* Loading State */}
        {isLoading && !data && (
          <Box
            sx={{
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              p: 4,
            }}
          >
            <CircularProgress size={40} sx={{ color: COLORS.vibrantTeal }} />
          </Box>
        )}

        {/* Notifications List */}
        {data && data.notifications.length > 0 && (
          <List sx={{ p: 0, maxHeight: 450, overflowY: "auto" }}>
            {data.notifications.map((notification, index) => (
              <Box key={notification.id}>
                <ListItemButton
                  onClick={() => handleNotificationClick(notification)}
                  sx={{
                    p: 2,
                    backgroundColor: notification.isRead
                      ? "transparent"
                      : COLORS.lightMintBg,
                    "&:hover": {
                      backgroundColor: notification.isRead
                        ? "rgba(0,0,0,0.04)"
                        : "rgba(27, 180, 137, 0.15)",
                    },
                  }}
                >
                  <Box sx={{ width: "100%" }}>
                    {/* Task Number and Date */}
                    <Box
                      sx={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        mb: 0.5,
                      }}
                    >
                      <Typography
                        sx={{
                          fontSize: 12,
                          fontWeight: 600,
                          color: COLORS.textSecondary,
                        }}
                      >
                        {notification.taskNumber}
                      </Typography>
                      <Typography
                        sx={{ fontSize: 11, color: COLORS.textSecondary }}
                      >
                        {notification.dueDate}
                      </Typography>
                    </Box>

                    {/* Title */}
                    <Typography
                      sx={{
                        fontSize: 14,
                        fontWeight: notification.isRead ? 400 : 600,
                        color: COLORS.deepNavy,
                        mb: 1,
                      }}
                    >
                      {notification.title}
                    </Typography>

                    <Chip
                      label={notification.entityType}
                      size="small"
                      sx={{
                        fontSize: 10,
                        height: 22,
                        mb: 1,
                        bgcolor: "rgba(23, 46, 78, 0.08)",
                        color: COLORS.deepNavy,
                        fontWeight: 600,
                      }}
                    />

                    {/* Status and Priority Chips */}
                    <Box
                      sx={{ display: "flex", gap: 1, mb: 1, flexWrap: "wrap" }}
                    >
                      <Chip
                        icon={
                          <Circle
                            size={8}
                            fill={getStatusColor(notification.status)}
                          />
                        }
                        label={notification.status.replace("-", " ")}
                        size="small"
                        sx={{
                          fontSize: 11,
                          height: 24,
                          backgroundColor: "transparent",
                          border: `1px solid ${getStatusColor(notification.status)}`,
                          color: getStatusColor(notification.status),
                          textTransform: "capitalize",
                        }}
                      />
                      {notification.priority !== "medium" && (
                        <Chip
                          label={notification.priority}
                          size="small"
                          sx={{
                            fontSize: 11,
                            height: 24,
                            backgroundColor: getPriorityColor(
                              notification.priority,
                            ),
                            color: "white",
                            textTransform: "capitalize",
                          }}
                        />
                      )}
                      {notification.isOverdue && (
                        <Chip
                          label="Overdue"
                          size="small"
                          sx={{
                            fontSize: 11,
                            height: 24,
                            backgroundColor: COLORS.deepRed,
                            color: "white",
                          }}
                        />
                      )}
                    </Box>

                    {/* Assigned By and Project */}
                    <Typography
                      sx={{ fontSize: 11, color: COLORS.textSecondary }}
                    >
                      {notification.assignedBy &&
                        `${notification.assignedBy.name}`}
                      {notification.project &&
                        ` • ${notification.project.name}`}
                    </Typography>
                  </Box>
                </ListItemButton>
                {index < data.notifications.length - 1 && <Divider />}
              </Box>
            ))}
          </List>
        )}

        {/* Empty State */}
        {data && data.notifications.length === 0 && (
          <Box sx={{ p: 4, textAlign: "center" }}>
            <Bell size={48} color={COLORS.lightGray} />
            <Typography
              sx={{ mt: 2, color: COLORS.textSecondary, fontSize: 14 }}
            >
              No action required
            </Typography>
            <Typography
              sx={{ mt: 0.5, color: COLORS.textSecondary, fontSize: 12 }}
            >
              You're all caught up!
            </Typography>
          </Box>
        )}

        {/* Footer */}
        {data && data.notifications.length > 0 && (
          <Box
            sx={{
              p: 2,
              borderTop: `1px solid ${COLORS.lightGray}`,
              textAlign: "center",
            }}
          >
            <Typography sx={{ fontSize: 12, color: COLORS.textSecondary }}>
              {data.summary.total} total tasks • {data.summary.overdue} overdue
            </Typography>
          </Box>
        )}
      </Menu>
    </>
  );
};

export default NotificationDropdown;
