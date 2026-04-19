import { Box, Button, Card, CardContent, Table, TableBody, TableCell, TableHead, TableRow, Typography } from "@mui/material";
import { useEffect, useState } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { API_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";

const NAVY = "#172E4E";
const GREEN = "#36D399";
const ORANGE = "#D97706";

type AnalyticsData = {
  monthlyRevenue: { month: string; revenue: number }[];
  topCompaniesByRevenue: { companyId: number; companyName: string; mrr: number }[];
  subscriptionBreakdown: { trial: number; paid: number };
};

const COLORS = [GREEN, ORANGE, NAVY, "#6366f1", "#ec4899"];

const SuperAdminAnalytics = () => {
  const { token } = useToken();
  const [data, setData] = useState<AnalyticsData | null>(null);

  useEffect(() => {
    if (!token) return;
    (async () => {
      const r = await fetch(`${API_BASE_URL}/super-admin/analytics`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const j = await r.json();
      if (r.ok) setData(j);
    })();
  }, [token]);

  const exportCsv = () => {
    if (!data) return;
    const lines = [
      ["month", "revenue"],
      ...data.monthlyRevenue.map((m) => [m.month, String(m.revenue)]),
      [],
      ["company", "mrr"],
      ...data.topCompaniesByRevenue.map((c) => [c.companyName, String(c.mrr)]),
    ];
    const blob = new Blob([lines.map((l) => l.join(",")).join("\n")], {
      type: "text/csv",
    });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = "nordsafe-analytics.csv";
    a.click();
  };

  if (!data) return <Typography>Loading…</Typography>;

  const pieData = [
    { name: "Trial", value: data.subscriptionBreakdown.trial },
    { name: "Paid", value: data.subscriptionBreakdown.paid },
  ];

  return (
    <Box>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
        <Typography variant="h4" fontWeight={800} sx={{ color: NAVY }}>
          Analytics
        </Typography>
        <Button variant="outlined" onClick={exportCsv} sx={{ borderColor: NAVY, color: NAVY }}>
          Export CSV
        </Button>
      </Box>

      <Card variant="outlined" sx={{ mb: 2 }}>
        <CardContent>
          <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
            Monthly revenue
          </Typography>
          <Box height={300}>
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data.monthlyRevenue}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="revenue" fill={GREEN} />
              </BarChart>
            </ResponsiveContainer>
          </Box>
        </CardContent>
      </Card>

      <Box display="flex" flexWrap="wrap" gap={2}>
        <Card variant="outlined" sx={{ flex: "1 1 320px" }}>
          <CardContent>
            <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
              Subscription mix
            </Typography>
            <Box height={260}>
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} label>
                    {pieData.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Legend />
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </Box>
          </CardContent>
        </Card>

        <Card variant="outlined" sx={{ flex: "1 1 360px" }}>
          <CardContent>
            <Typography fontWeight={700} sx={{ color: NAVY }} gutterBottom>
              Top companies by revenue (MRR)
            </Typography>
            <Table size="small">
              <TableHead>
                <TableRow>
                  <TableCell>Company</TableCell>
                  <TableCell align="right">MRR</TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {data.topCompaniesByRevenue.map((c) => (
                  <TableRow key={c.companyId}>
                    <TableCell>{c.companyName}</TableCell>
                    <TableCell align="right">${c.mrr.toFixed(2)}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </Box>
    </Box>
  );
};

export default SuperAdminAnalytics;
