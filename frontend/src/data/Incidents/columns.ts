import { GridColDef } from "@mui/x-data-grid";

export const incidentColumns: GridColDef[] = [
  { field: "formattedId", headerName: "ID", width: 120 },
  { field: "status", headerName: "Status", width: 120 },
  { field: "date", headerName: "Date of report", width: 150 },
  { field: "time", headerName: "Time of report", width: 150 },
  { field: "type", headerName: "Report type", width: 200 },
  { field: "type_of_incident", headerName: "Type of Incident", width: 200 },
  { field: "subtype", headerName: "Incident Subtype", width: 200 },
  { field: "subcategory", headerName: "Incident Subcategory", width: 250 },
  { field: "description_of_incident", headerName: "Description of the Incident", width: 300 }
];
