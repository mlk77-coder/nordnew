import { GridColDef } from "@mui/x-data-grid";
import EntranceTimeInput from "../../components/EntranceTimeInput";
import dayjs from "dayjs";

export const entranceLogColumns: GridColDef[] = [
  {
    field: "fullname",
  },
  {
    field: "inDate",
    headerName: "In date",
    renderCell: (params) => (
      <>{dayjs(params.row.inTime).format("YYYY/MM/DD")}</>
    ),
  },
  {
    field: "inTime",
    headerName: "In time",
    valueGetter: (value) => (value ? dayjs(value).format("hh:mm:ss") : "-"),
  },
  {
    field: "outTime",
    headerName: "Out time",
    renderCell: (params) =>
      params.value == "-" ? (
        <EntranceTimeInput type="out" id={params.id} />
      ) : (
        <>{`${new Date(params.value)}`}</>
      ),
  },
  {
    field: "extraTime",
    headerName: "Extra time",
    renderCell: (params) => (
      <EntranceTimeInput
        type="extra"
        id={params.id}
        value={params.value == "-" ? "" : params.value}
      />
    ),
  },
];
