// ═══════════════════════════════════════════════════════
// frontend/src/data/PermitToWork/columns.tsx
// ═══════════════════════════════════════════════════════
import { Chip } from "@mui/material";
import { GridColDef } from "@mui/x-data-grid";

const statusColors: Record<string, "success"|"warning"|"error"|"default"> = {
  approved: "success", pending: "warning",
  rejected: "error",   closed: "default",
  active:   "success", draft:  "default",
};

const typeLabels: Record<string, string> = {
  "hot-work":      "🔥 Hot Work",
  "electrical":    "⚡ Electrical",
  "confined-space":"🧱 Confined Space",
  "work-at-height":"🪂 Work at Height",
  "general":       "📋 General",
};

export const permitToWorkColumns: GridColDef[] = [
  { field: "formattedId",   headerName: "ID",           width: 120 },
  { field: "permitType",    headerName: "Type",          width: 170,
    renderCell: (p) => typeLabels[p.value] || p.value },
  { field: "title",         headerName: "Activity",      flex: 1 },
  { field: "requesterName", headerName: "Requested By",  width: 160 },
  { field: "status",        headerName: "Status",        width: 130,
    renderCell: (p) => (
      <Chip size="small" label={p.value} color={statusColors[p.value] || "default"} />
    ),
  },
  { field: "expiresAt",     headerName: "Expires",       width: 130,
    renderCell: (p) => p.value ? new Date(p.value).toLocaleDateString() : "—" },
];
