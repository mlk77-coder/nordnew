import { GridColDef } from "@mui/x-data-grid";

export const hazardColumns: GridColDef[] = [
  { field: "formattedId", headerName: "ID", width: 120 },
  { field: "status" }
];
