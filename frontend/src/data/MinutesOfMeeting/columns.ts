import { GridColDef } from "@mui/x-data-grid";

export const minutesOfMeetingColumns: GridColDef[] = [
  {
    field: "formattedId",
    headerName: "ID",
    width: 120,
  },
  {
    field: "meeting_date",
    headerName: "Meeting date",
  },
  {
    field: "meeting_title",
    headerName: "Meeting Title",
  },
  {
    field: "classification",
    headerName: "Classification",
  },
  {
    field: "status",
    headerName: "Status",
  },
];
