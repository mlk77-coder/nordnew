import { GridColDef } from "@mui/x-data-grid";

export const riskAssessmentColumns: GridColDef[] = [
  {
    field: "formattedId",
    headerName: "ID",
    width: 120,
  },
  {
    field: "document_id",
    headerName: "Document ID",
  },
  {
    field: "title",
    headerName: "Title",
  },
];
