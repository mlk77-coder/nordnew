import { GridColDef } from "@mui/x-data-grid";

export const JobSafetyAnalysisColumns: GridColDef[] = [
  {
    field: "formattedId",
    headerName: "ID",
    width: 120,
  },
  {
    field: "task_activity",
    headerName: "Task / Activity",
  },
  {
    field: "jsa_responsible",
    headerName: "JSA Responsible (Name / Signature / Date)",
  },
];
