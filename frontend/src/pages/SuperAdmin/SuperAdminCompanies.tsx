import {
  Box,
  Button,
  Chip,
  TextField,
  Typography,
} from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";

const NAVY = "#172E4E";
const GREEN = "#36D399";
const TRIAL = "#D97706";
const EXPIRED = "#DC2626";

type Row = {
  id: number;
  name: string;
  email: string | null;
  country: string | null;
  subscriptionStatus: string;
  subscriptionEndsAt: string | null;
  usersCount: number;
  projectsCount: number;
  createdAt: string;
};

const SuperAdminCompanies = () => {
  const { token } = useToken();
  const navigate = useNavigate();
  const [rows, setRows] = useState<Row[]>([]);
  const [total, setTotal] = useState(0);
  const [page, setPage] = useState(0);
  const [pageSize, setPageSize] = useState(20);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);

  const load = async () => {
    if (!token) return;
    setLoading(true);
    try {
      const q = new URLSearchParams({
        page: String(page + 1),
        limit: String(pageSize),
        search,
      });
      const r = await fetch(`${API_BASE_URL}/super-admin/companies?${q}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.message);
      setRows(j.data.map((x: Row & { id: number }) => ({ ...x, id: x.id })));
      setTotal(j.total);
    } catch {
      setRows([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, page, pageSize]);

  const columns: GridColDef<Row>[] = useMemo(
    () => [
      { field: "name", headerName: "Company", flex: 1, minWidth: 160 },
      { field: "country", headerName: "Country", width: 90 },
      {
        field: "subscriptionStatus",
        headerName: "Status",
        width: 120,
        renderCell: (p) => {
          const s = p.value as string;
          const color =
            s === "active" ? GREEN : s === "trial" ? TRIAL : EXPIRED;
          return (
            <Chip
              label={s}
              size="small"
              sx={{
                bgcolor: `${color}22`,
                color,
                fontWeight: 700,
                textTransform: "capitalize",
              }}
            />
          );
        },
      },
      { field: "usersCount", headerName: "Users", width: 80 },
      { field: "projectsCount", headerName: "Projects", width: 90 },
      {
        field: "subscriptionEndsAt",
        headerName: "Subscription end",
        width: 140,
        valueFormatter: (v) =>
          v ? new Date(v as string).toLocaleDateString() : "—",
      },
    ],
    [],
  );

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ color: NAVY, mb: 2 }}>
        Companies
      </Typography>
      <Box display="flex" gap={2} mb={2} flexWrap="wrap">
        <TextField
          size="small"
          label="Search name / email"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ minWidth: 260 }}
        />
        <Button
          variant="contained"
          onClick={() => {
            setPage(0);
            load();
          }}
          sx={{ bgcolor: NAVY }}
        >
          Search
        </Button>
      </Box>
      <DataGrid
        rows={rows}
        columns={columns}
        loading={loading}
        pageSizeOptions={[10, 20, 50]}
        paginationModel={{ page, pageSize }}
        onPaginationModelChange={(m) => {
          setPage(m.page);
          setPageSize(m.pageSize);
        }}
        rowCount={total}
        paginationMode="server"
        onRowClick={(params) => navigate(`/super-admin/companies/${params.id}`)}
        sx={{
          border: "1px solid #e2e8f0",
          bgcolor: "white",
          "& .MuiDataGrid-columnHeaders": { bgcolor: "#f8fafc" },
          cursor: "pointer",
        }}
        disableRowSelectionOnClick
      />
    </Box>
  );
};

export default SuperAdminCompanies;
