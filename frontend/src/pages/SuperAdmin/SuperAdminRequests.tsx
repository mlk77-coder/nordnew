import {
  Alert,
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useMemo, useState } from "react";
import { API_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";

const NAVY = "#172E4E";
const GREEN = "#36D399";

type ReqRow = {
  id: number;
  companyName: string;
  companyEmail: string | null;
  usersCount: number;
  projectsCount: number;
  monthlySDSSearchCount: number;
  monthlySDSSaveCount: number;
  createdAt: string;
};

const SuperAdminRequests = () => {
  const { token } = useToken();
  const [rows, setRows] = useState<ReqRow[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [dialogId, setDialogId] = useState<number | null>(null);
  const [userPrice, setUserPrice] = useState(10);
  const [projectPrice, setProjectPrice] = useState(50);
  const [SDSSavePrice, setSDSSavePrice] = useState(5);
  const [SDSSearchPerSavePrice, setSDSSearchPerSavePrice] = useState(2);

  const selected = rows.find((r) => r.id === dialogId);

  const totalPreview = useMemo(() => {
    if (!selected) return 0;
    return (
      selected.usersCount * userPrice +
      selected.projectsCount * projectPrice +
      selected.monthlySDSSaveCount * SDSSavePrice +
      selected.monthlySDSSaveCount * SDSSearchPerSavePrice
    );
  }, [selected, userPrice, projectPrice, SDSSavePrice, SDSSearchPerSavePrice]);

  const load = async () => {
    if (!token) return;
    try {
      const r = await fetch(`${API_BASE_URL}/super-admin/requests`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const j = await r.json();
      if (!r.ok) throw new Error(j.message);
      setRows(j);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Failed");
    }
  };

  useEffect(() => {
    load();
  }, [token]);

  const savePrices = async () => {
    if (!token || dialogId == null) return;
    const r = await fetch(`${API_BASE_URL}/super-admin/requests/${dialogId}/price`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        userPrice,
        projectPrice,
        SDSSavePrice,
        SDSSearchPerSavePrice,
      }),
    });
    const j = await r.json();
    if (!r.ok) {
      setError(j.message);
      return;
    }
    setDialogId(null);
    load();
  };

  if (error) return <Alert severity="error">{error}</Alert>;

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ color: NAVY, mb: 2 }}>
        Pending subscription requests
      </Typography>
      <Table size="small" sx={{ bgcolor: "white", border: "1px solid #e2e8f0" }}>
        <TableHead>
          <TableRow>
            <TableCell>Company</TableCell>
            <TableCell>Users</TableCell>
            <TableCell>Projects</TableCell>
            <TableCell>SDS search / mo</TableCell>
            <TableCell>SDS save / mo</TableCell>
            <TableCell>Requested</TableCell>
            <TableCell />
          </TableRow>
        </TableHead>
        <TableBody>
          {rows.map((row) => (
            <TableRow key={row.id}>
              <TableCell>
                {row.companyName}
                <Typography variant="caption" display="block" color="text.secondary">
                  {row.companyEmail}
                </Typography>
              </TableCell>
              <TableCell>{row.usersCount}</TableCell>
              <TableCell>{row.projectsCount}</TableCell>
              <TableCell>{row.monthlySDSSearchCount}</TableCell>
              <TableCell>{row.monthlySDSSaveCount}</TableCell>
              <TableCell>{new Date(row.createdAt).toLocaleString()}</TableCell>
              <TableCell>
                <Button size="small" variant="contained" sx={{ bgcolor: NAVY }} onClick={() => setDialogId(row.id)}>
                  Set prices
                </Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>

      <Dialog open={dialogId != null} onClose={() => setDialogId(null)} maxWidth="sm" fullWidth>
        <DialogTitle>Set subscription prices</DialogTitle>
        <DialogContent>
          <TextField
            fullWidth
            margin="normal"
            label="User price (per user / month)"
            type="number"
            value={userPrice}
            onChange={(e) => setUserPrice(Number(e.target.value))}
          />
          <TextField
            fullWidth
            margin="normal"
            label="Project price (per project / month)"
            type="number"
            value={projectPrice}
            onChange={(e) => setProjectPrice(Number(e.target.value))}
          />
          <TextField
            fullWidth
            margin="normal"
            label="SDS save price (per save)"
            type="number"
            value={SDSSavePrice}
            onChange={(e) => setSDSSavePrice(Number(e.target.value))}
          />
          <TextField
            fullWidth
            margin="normal"
            label="SDS search price (per save add-on)"
            type="number"
            value={SDSSearchPerSavePrice}
            onChange={(e) => setSDSSearchPerSavePrice(Number(e.target.value))}
          />
          <Typography variant="h6" sx={{ mt: 2, color: GREEN }}>
            Estimated monthly total: ${totalPreview.toFixed(2)}
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogId(null)}>Cancel</Button>
          <Button onClick={savePrices} variant="contained" sx={{ bgcolor: GREEN, color: NAVY }}>
            Save & email
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SuperAdminRequests;
