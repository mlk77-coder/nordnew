import {
  Alert,
  Box,
  Card,
  CardContent,
  Chip,
  Grid2,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { API_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";

const NAVY = "#172E4E";
const GREEN = "#36D399";

type DashboardData = {
  totalCompanies: number;
  activeSubscriptions: number;
  trialCompanies: number;
  pendingRequests: number;
  totalRevenue: number;
  companiesExpiringSoon: { companyId: number; companyName: string; subscriptionEndsAt: string }[];
  monthlyRevenue: { month: string; revenue: number }[];
  recentCompanies: {
    id: number;
    name: string;
    createdAt: string;
    subscription: { subscriptionType?: string; subscriptionEndsAt?: string } | null;
  }[];
};

const SuperAdminDashboard = () => {
  const { token } = useToken();
  const [data, setData] = useState<DashboardData | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!token) return;
    (async () => {
      try {
        const r = await fetch(`${API_BASE_URL}/super-admin/dashboard`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const j = await r.json();
        if (!r.ok) throw new Error(j.message || "Failed");
        setData(j);
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Error");
      }
    })();
  }, [token]);

  if (error) return <Alert severity="error">{error}</Alert>;
  if (!data) return <Typography>Loading…</Typography>;

  return (
    <Box>
      <Typography variant="h4" fontWeight={800} sx={{ color: NAVY, mb: 3 }}>
        Dashboard
      </Typography>

      <Grid2 container spacing={2} mb={2}>
        {[
          { label: "Total companies", value: data.totalCompanies },
          { label: "Active (paid)", value: data.activeSubscriptions, color: GREEN },
          { label: "Trial", value: data.trialCompanies, color: "#D97706" },
          { label: "Pending requests", value: data.pendingRequests, color: NAVY },
        ].map((c) => (
          <Grid2 size={{ xs: 12, sm: 6, md: 3 }} key={c.label}>
            <Card variant="outlined" sx={{ borderColor: "divider" }}>
              <CardContent>
                <Typography variant="body2" color="text.secondary">
                  {c.label}
                </Typography>
                <Typography variant="h4" fontWeight={800} sx={{ color: c.color || NAVY }}>
                  {c.value}
                </Typography>
              </CardContent>
            </Card>
          </Grid2>
        ))}
      </Grid2>

      <Grid2 container spacing={2} mb={2}>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Card variant="outlined">
            <CardContent>
              <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
                Revenue (MRR estimate)
              </Typography>
              <Typography variant="h3" fontWeight={800} sx={{ color: GREEN }}>
                ${data.totalRevenue.toLocaleString()}
              </Typography>
            </CardContent>
          </Card>
        </Grid2>
        <Grid2 size={{ xs: 12, md: 6 }}>
          <Card variant="outlined">
            <CardContent>
              <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
                Expiring within 7 days
              </Typography>
              {data.companiesExpiringSoon.length === 0 ? (
                <Typography color="text.secondary">None</Typography>
              ) : (
                data.companiesExpiringSoon.map((c) => (
                  <Chip
                    key={c.companyId}
                    label={`${c.companyName} · ${new Date(c.subscriptionEndsAt).toLocaleDateString()}`}
                    sx={{ mr: 0.5, mb: 0.5 }}
                    color="warning"
                    size="small"
                  />
                ))
              )}
            </CardContent>
          </Card>
        </Grid2>
      </Grid2>

      <Card variant="outlined" sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
            Monthly revenue (last 12 months)
          </Typography>
          <Box height={320}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" tick={{ fontSize: 11 }} />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill={GREEN} radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>

      <Card variant="outlined">
        <CardContent>
          <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
            Recent companies
          </Typography>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Name</TableCell>
                <TableCell>Status</TableCell>
                <TableCell>Registered</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {data.recentCompanies.map((c) => {
                const sub = c.subscription;
                let status = "—";
                let chip: "default" | "success" | "warning" | "error" = "default";
                if (sub) {
                  const ends = sub.subscriptionEndsAt
                    ? new Date(sub.subscriptionEndsAt)
                    : null;
                  if (ends && ends < new Date()) {
                    status = "Expired";
                    chip = "error";
                  } else if (sub.subscriptionType === "paid") {
                    status = "Active";
                    chip = "success";
                  } else {
                    status = "Trial";
                    chip = "warning";
                  }
                }
                return (
                  <TableRow key={c.id}>
                    <TableCell>{c.name}</TableCell>
                    <TableCell>
                      <Chip label={status} color={chip} size="small" />
                    </TableCell>
                    <TableCell>{new Date(c.createdAt).toLocaleString()}</TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </Box>
  );
};

export default SuperAdminDashboard;
