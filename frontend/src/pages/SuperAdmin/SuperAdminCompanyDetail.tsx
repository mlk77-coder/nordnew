import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  MenuItem,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { API_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";

const NAVY = "#172E4E";
const GREEN = "#36D399";

const SuperAdminCompanyDetail = () => {
  const { id } = useParams();
  const { token } = useToken();
  const navigate = useNavigate();
  const [data, setData] = useState<unknown>(null);
  const [error, setError] = useState<string | null>(null);
  const [extendOpen, setExtendOpen] = useState(false);
  const [months, setMonths] = useState(1);

  const load = async () => {
    if (!token || !id) return;
    const r = await fetch(`${API_BASE_URL}/super-admin/companies/${id}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const j = await r.json();
    if (!r.ok) {
      setError(j.message);
      return;
    }
    setData(j);
  };

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [token, id]);

  const extendSub = async () => {
    if (!token || !id) return;
    await fetch(`${API_BASE_URL}/super-admin/companies/${id}/extend`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ months }),
    });
    setExtendOpen(false);
    load();
  };

  const suspend = async () => {
    if (!token || !id) return;
    await fetch(`${API_BASE_URL}/super-admin/companies/${id}/suspend`, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}` },
    });
    load();
  };

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!data) return <Typography>Loading…</Typography>;

  const payload = data as {
    company: Record<string, unknown>;
    subscription: Record<string, unknown> | null;
    users: { id: number; fullname: string; email: string; role: string; createdAt: string }[];
    projects: { id: number; name: string }[];
  };

  return (
    <Box>
      <Button onClick={() => navigate("/super-admin/companies")} sx={{ mb: 2 }}>
        ← Back
      </Button>
      <Typography variant="h4" fontWeight={800} sx={{ color: NAVY, mb: 2 }}>
        {String(payload.company.name)}
      </Typography>

      <Box display="flex" gap={1} mb={2} flexWrap="wrap">
        <Button variant="contained" sx={{ bgcolor: GREEN, color: NAVY }} onClick={() => setExtendOpen(true)}>
          Extend subscription
        </Button>
        <Button variant="outlined" color="error" onClick={suspend}>
          Suspend
        </Button>
      </Box>

      <Card variant="outlined" sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
            Company
          </Typography>
          <Typography variant="body2">Email: {String(payload.company.email ?? "—")}</Typography>
          <Typography variant="body2">Country: {String(payload.company.country ?? "—")}</Typography>
          <Typography variant="body2">Phone: {String(payload.company.phoneNumber ?? "—")}</Typography>
          <Typography variant="body2">Org #: {String(payload.company.orgNumber ?? "—")}</Typography>
        </CardContent>
      </Card>

      {payload.subscription && (
        <Card variant="outlined" sx={{ mb: 2 }}>
          <CardContent>
            <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
              Subscription
            </Typography>
            <Typography variant="body2">
              Ends:{" "}
              {payload.subscription.subscriptionEndsAt
                ? new Date(String(payload.subscription.subscriptionEndsAt)).toLocaleString()
                : "—"}
            </Typography>
            <Typography variant="body2">Type: {String(payload.subscription.subscriptionType)}</Typography>
            <Typography variant="body2">Users limit: {String(payload.subscription.usersCount)}</Typography>
            <Typography variant="body2">Projects limit: {String(payload.subscription.projectsCount)}</Typography>
          </CardContent>
        </Card>
      )}

      <Card variant="outlined" sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
            Users
          </Typography>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Role</TableCell>
                <TableCell>Created</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {payload.users.map((u) => (
                <TableRow key={u.id}>
                  <TableCell>{u.fullname}</TableCell>
                  <TableCell>{u.email}</TableCell>
                  <TableCell>{u.role}</TableCell>
                  <TableCell>{new Date(u.createdAt).toLocaleDateString()}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Card variant="outlined">
        <CardContent>
          <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
            Projects
          </Typography>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>ID</TableCell>
                <TableCell>Name</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {payload.projects.map((p) => (
                <TableRow key={p.id}>
                  <TableCell>{p.id}</TableCell>
                  <TableCell>{p.name}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Dialog open={extendOpen} onClose={() => setExtendOpen(false)}>
        <DialogTitle>Extend subscription</DialogTitle>
        <DialogContent>
          <TextField
            select
            fullWidth
            label="Months"
            value={months}
            onChange={(e) => setMonths(Number(e.target.value))}
            sx={{ mt: 1 }}
          >
            {Array.from({ length: 24 }, (_, i) => i + 1).map((m) => (
              <MenuItem key={m} value={m}>
                {m} months
              </MenuItem>
            ))}
          </TextField>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setExtendOpen(false)}>Cancel</Button>
          <Button onClick={extendSub} variant="contained" sx={{ bgcolor: NAVY }}>
            Apply
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default SuperAdminCompanyDetail;
