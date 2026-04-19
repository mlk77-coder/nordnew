import { GridColDef } from "@mui/x-data-grid";

export const checklistsColumns: GridColDef[] = [
  {
    field: "formattedId",
    headerName: "ID",
  },
  {
    field: "type",
    headerName: "Type of checklist",
  },
  {
    field: "subtype",
    headerName: "Checklist Subtype",
  },
];

export default checklistsColumns;
