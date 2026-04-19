import { EditRounded, VisibilityRounded } from "@mui/icons-material";
import { Action } from "../../types/Sidebar";

export const hazopActions: Action[] = [
  {
    icon: <VisibilityRounded />,
    onClick: ({ row }) => {
      // Navigate to study detail view
      window.location.href = `/safety-tools/hazop/${row.id}`;
    },
    color: "blue",
  },
  {
    icon: <EditRounded />,
    onClick: ({ row }) => {
      // Navigate to edit wizard (future implementation)
      // For now, navigate to detail view
      window.location.href = `/safety-tools/hazop/${row.id}`;
    },
    color: "green",
  },
];
