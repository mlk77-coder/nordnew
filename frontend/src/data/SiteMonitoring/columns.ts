import { GridColDef } from "@mui/x-data-grid";

export const siteMonitoringColumns: GridColDef[] = [
  { field: "formattedId", headerName: "ID", width: 120 },
  { field: "status", headerName: "Status", width: 120 },
  { field: "date_of_visit", headerName: "Date of Visit", width: 150 },
  { field: "time_of_visit", headerName: "Time of Visit", width: 150 },
  { field: "purpose_of_visit", headerName: "Purpose", width: 200 },
  { field: "current_phase_of_construction", headerName: "Current Phase of Construction", width: 250 },
  { field: "number_of_workers_on_site", headerName: "Number of Workers on Site", width: 200 },
  { field: "key_ongoing_activities", headerName: "Key Ongoing Activities", width: 250 },
  { field: "ppe_usage", headerName: "PPE Usage", width: 150 }
];
