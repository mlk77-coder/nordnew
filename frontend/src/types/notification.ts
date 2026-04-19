// Notification Types

export type EntityType =
  | "Deviations"
  | "Site Monitoring"
  | "Case Investigation"
  | "SDS"
  | "Risk Assessment"
  | "Job Safety Analysis"
  | "Training"
  | "Leave Request";
export type NotificationStatus = "pending" | "in-progress" | "completed" | "cancelled";
export type NotificationPriority = "low" | "medium" | "high" | "urgent";

export interface Notification {
  id: number;
  taskNumber: string;
  title: string;
  description: string | null;
  entityType: EntityType;
  entityId: number;
  status: NotificationStatus;
  priority: NotificationPriority;
  dueDate: string | null; // Formatted date (e.g., "11/2/2025")
  dueDateRaw: string | null; // ISO timestamp
  isOverdue: boolean;
  assignedBy: {
    id: number;
    name: string;
    email: string;
  } | null;
  project: {
    id: number;
    name: string;
  } | null;
  isRead: boolean;
  readAt: string | null;
  createdAt: string;
  metadata: Record<string, any> | null;
}

export interface NotificationSummary {
  total: number;
  byStatus: {
    pending: number;
    inProgress: number;
  };
  byPriority: {
    urgent: number;
    high: number;
    medium: number;
    low: number;
  };
  overdue: number;
  unread: number;
}

export interface NotificationsResponse {
  notifications: Notification[];
  summary: NotificationSummary;
}

export interface NotificationCountResponse {
  count: number;
}

export interface NotificationsParams {
  status?: NotificationStatus;
  entityType?: EntityType;
  limit?: number;
}
