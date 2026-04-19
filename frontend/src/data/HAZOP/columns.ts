import { GridColDef } from "@mui/x-data-grid";
import dayjs from "dayjs";

export const hazopColumns: GridColDef[] = [
  {
    field: "formattedId",
    headerName: "ID",
    width: 120,
  },
  {
    field: "title",
    headerName: "Title",
    minWidth: 250,
    flex: 1,
  },
  {
    field: "studyType",
    headerName: "Type",
    width: 100,
    valueGetter: (params: any) => {
      const value = params?.row?.studyType ?? params;
      if (value === "hazop") return "HAZOP";
      if (value === "hazid") return "HAZID";
      return value || "N/A";
    },
  },
  {
    field: "processType",
    headerName: "Process Type",
    width: 150,
    valueGetter: (params: any) => {
      const value = params?.row?.processType ?? params;
      if (!value || value === 'N/A') return "N/A";
      if (typeof value !== 'string') return "N/A";
      // Capitalize and format process type
      return value
        .split("-")
        .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
    },
  },
  {
    field: "projectPhase",
    headerName: "Project Phase",
    width: 150,
    valueGetter: (params: any) => {
      const value = params?.row?.projectPhase ?? params;
      if (!value || value === 'N/A') return "N/A";
      if (typeof value !== 'string') return "N/A";
      // Capitalize first letter
      return value.charAt(0).toUpperCase() + value.slice(1);
    },
  },
  {
    field: "studyLeader",
    headerName: "Study Leader",
    width: 180,
  },
  {
    field: "createdAt",
    headerName: "Created Date",
    width: 150,
    valueGetter: (params: any) => {
      const value = params?.row?.createdAt ?? params;
      return value ? dayjs(value).format("YYYY/MM/DD") : "-";
    },
  },
];
