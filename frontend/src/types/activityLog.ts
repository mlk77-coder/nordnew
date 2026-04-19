// Activity Log Types

export interface Activity {
  id: number;
  userId: number;
  username: string; // User's full name
  email: string;
  userRole: string; // User's role (admin, user, etc.)
  action: string; // create, edit, delete, assign, status_change, etc.
  moduleType: string; // Formatted entity type (Deviation, Site Monitoring, etc.)
  entityType: string; // Raw entity type
  entityId: number | null;
  projectName: string; // Project name
  projectId: number | null;
  actionDescription: string; // Human-readable description
  statusChange: { from: string; to: string } | null; // Status change details
  assignerName: string | null; // Who assigned (for assignment actions)
  assignedToName: string | null; // Who was assigned (for assignment actions)
  date: string; // Formatted date (YYYY-MM-DD)
  time: string; // Formatted time (e.g., "3:00 pm")
  timestamp: string; // ISO timestamp
  avatar: string; // User initials
  badge: string | null; // "New Report", "Status Change", etc.
  metadata: Record<string, any> | null;
}

export interface ActivitySummary {
  totalActivities: number;
  dateRange: {
    from: string;
    to: string;
    days: number;
  };
  filters: {
    companyId: number | null;
    projectId: number | null;
    userId: number | null;
    action: string | null;
    entityType: string | null;
  };
  byAction: Record<string, number>;
  byEntityType: Record<string, number>;
}

export interface ActivityLogResponse {
  activities: Activity[];
  summary: ActivitySummary;
  message?: string; // Optional message (e.g., "Table not found")
}

export interface ActivityLogParams {
  limit?: number;
  days?: number;
  companyId?: number | string;
  projectId?: number | string;
  userId?: number | string;
  action?: string;
  entityType?: string;
}
