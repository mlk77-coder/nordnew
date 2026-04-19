import { useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControl,
  Grid,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Tab,
  Tabs,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import dayjs from "dayjs";
import { API_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";
import EntranceTimeInput from "../components/EntranceTimeInput";
import { useTriggers } from "../context/TriggersContext";

const NAVY = "#172E4E";
const GREEN = "#36D399";
const PENDING = "#D97706";
const APPROVED = "#36D399";
const REJECTED = "#DC2626";

const LEAVE_TYPES = [
  "Annual Leave",
  "Sick Leave",
  "Emergency Leave",
  "Maternity/Paternity Leave",
  "Unpaid Leave",
  "Other",
] as const;

type LeaveStatus = "pending" | "approved" | "rejected";

interface AttendanceRow {
  id: number;
  fullname?: string | null;
  inTime: string;
  outTime: string | null;
  extraTime?: string | null;
  projectName?: string | null;
  hoursWorked?: number | null;
  status: string;
}

interface LeaveRow {
  id: number;
  type: string;
  startDate: string;
  endDate: string;
  days: number;
  comment: string | null;
  status: LeaveStatus;
  reviewNote?: string | null;
  employee?: {
    id: number;
    fullname: string;
    email: string;
    role: string;
    department: string | null;
  } | null;
}

interface CompanyUser {
  id: number;
  fullname: string;
  email: string;
  role: string;
  department: string | null;
  jobDesc: string | null;
  phone?: string | null;
  createdAt?: string;
}

interface HrStatus {
  hasHr: boolean;
  hrUser: { id: number; fullname: string; email: string } | null;
}

function statusChip(status: LeaveStatus) {
  const color = status === "pending" ? PENDING : status === "approved" ? APPROVED : REJECTED;
  return (
    <Chip
      size="small"
      label={status}
      sx={{ bgcolor: color, color: "#fff", fontWeight: 600, textTransform: "capitalize" }}
    />
  );
}

const EmployeePortal = () => {
  const { token, decodedToken, activeProject } = useToken();
  const { reloadTrigger, setReloadTrigger } = useTriggers();
  const location = useLocation();
  const navigate = useNavigate();
  const role = decodedToken.role;
  const isCompanyWidePortal =
    role === "hr" || role === "admin" || role === "super-admin";
  const isHrOnly = role === "hr";

  const [tab, setTab] = useState(0);
  const [myAttendance, setMyAttendance] = useState<AttendanceRow[]>([]);
  const [allAttendance, setAllAttendance] = useState<AttendanceRow[]>([]);
  const [myLeaves, setMyLeaves] = useState<LeaveRow[]>([]);
  const [companyLeaves, setCompanyLeaves] = useState<LeaveRow[]>([]);
  const [employees, setEmployees] = useState<CompanyUser[]>([]);
  const [hrStatus, setHrStatus] = useState<HrStatus | null>(null);

  const [empNameFilter, setEmpNameFilter] = useState("");
  const [attStart, setAttStart] = useState("");
  const [attEnd, setAttEnd] = useState("");

  const [leaveStatusFilter, setLeaveStatusFilter] = useState<string>("");
  const [leaveEmployeeFilter, setLeaveEmployeeFilter] = useState<string>("");

  const [leaveDialogOpen, setLeaveDialogOpen] = useState(false);
  const [leaveForm, setLeaveForm] = useState<{
    type: string;
    startDate: string;
    endDate: string;
    comment: string;
  }>({
    type: LEAVE_TYPES[0],
    startDate: "",
    endDate: "",
    comment: "",
  });
  const [leaveError, setLeaveError] = useState<string | null>(null);

  const [rejectOpen, setRejectOpen] = useState(false);
  const [rejectId, setRejectId] = useState<number | null>(null);
  const [rejectNote, setRejectNote] = useState("");

  const [profileOpen, setProfileOpen] = useState(false);
  const [profileUser, setProfileUser] = useState<CompanyUser | null>(null);
  const [profileForm, setProfileForm] = useState({
    role: "",
    department: "",
    jobDesc: "",
  });
  const [profileError, setProfileError] = useState<string | null>(null);

  const authHeaders = useMemo(
    () => ({ Authorization: `Bearer ${token}`, "Content-Type": "application/json" }),
    [token],
  );

  const loadMyAttendance = useCallback(async () => {
    if (!token || !activeProject?.id) return;
    const q = new URLSearchParams({
      scope: "my",
      projectId: String(activeProject.id),
    });
    const res = await fetch(`${API_BASE_URL}/entrance-log?${q}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) setMyAttendance(Array.isArray(data) ? data : []);
  }, [token, activeProject?.id]);

  const loadAllAttendance = useCallback(async () => {
    if (!token || !isCompanyWidePortal) return;
    const q = new URLSearchParams();
    if (empNameFilter.trim()) q.set("employeeName", empNameFilter.trim());
    if (attStart) q.set("startDate", attStart);
    if (attEnd) q.set("endDate", attEnd);
    const res = await fetch(`${API_BASE_URL}/entrance-log?${q}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) setAllAttendance(Array.isArray(data) ? data : []);
  }, [token, isCompanyWidePortal, empNameFilter, attStart, attEnd]);

  const loadMyLeaves = useCallback(async () => {
    if (!token) return;
    const res = await fetch(`${API_BASE_URL}/leave-requests/my`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) setMyLeaves(Array.isArray(data) ? data : []);
  }, [token]);

  const loadCompanyLeaves = useCallback(async () => {
    if (!token || !isCompanyWidePortal) return;
    const q = new URLSearchParams();
    if (leaveStatusFilter) q.set("status", leaveStatusFilter);
    if (leaveEmployeeFilter) q.set("employeeId", leaveEmployeeFilter);
    const res = await fetch(`${API_BASE_URL}/leave-requests?${q}`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) setCompanyLeaves(Array.isArray(data) ? data : []);
  }, [token, isCompanyWidePortal, leaveStatusFilter, leaveEmployeeFilter]);

  const loadEmployees = useCallback(async () => {
    if (!token || !isCompanyWidePortal) return;
    const res = await fetch(`${API_BASE_URL}/users`, { headers: { Authorization: `Bearer ${token}` } });
    const data = await res.json();
    if (res.ok) setEmployees(Array.isArray(data) ? data : []);
  }, [token, isCompanyWidePortal]);

  const loadHrStatus = useCallback(async () => {
    if (!token || !isCompanyWidePortal) return;
    const res = await fetch(`${API_BASE_URL}/users/hr-status`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (res.ok) setHrStatus(data);
  }, [token, isCompanyWidePortal]);

  useEffect(() => {
    const path = location.pathname;
    if (isCompanyWidePortal) {
      if (path.endsWith("/leave-requests")) setTab(1);
      else if (path.endsWith("/profiles")) setTab(2);
      else setTab(0);
    } else {
      if (path.endsWith("/profiles")) {
        navigate("/employee-portal", { replace: true });
        setTab(0);
      } else if (path.endsWith("/leave-requests")) setTab(1);
      else setTab(0);
    }
  }, [location.pathname, isCompanyWidePortal, navigate]);

  useEffect(() => {
    if (!isCompanyWidePortal) loadMyAttendance();
  }, [isCompanyWidePortal, loadMyAttendance]);

  useEffect(() => {
    if (!reloadTrigger) return;
    if (!isCompanyWidePortal) void loadMyAttendance();
    setReloadTrigger(false);
  }, [reloadTrigger, isCompanyWidePortal, loadMyAttendance, setReloadTrigger]);

  useEffect(() => {
    if (isCompanyWidePortal && tab === 0) loadAllAttendance();
  }, [isCompanyWidePortal, tab, loadAllAttendance]);

  useEffect(() => {
    if (isCompanyWidePortal) {
      void loadEmployees();
    }
  }, [isCompanyWidePortal, loadEmployees]);

  useEffect(() => {
    if (role === "hr") {
      void loadAllAttendance();
      void loadCompanyLeaves();
    }
  }, [role, loadAllAttendance, loadCompanyLeaves]);

  useEffect(() => {
    if (!isCompanyWidePortal) {
      if (tab === 1) loadMyLeaves();
    } else if (tab === 1) {
      loadCompanyLeaves();
    }
  }, [isCompanyWidePortal, tab, loadMyLeaves, loadCompanyLeaves]);

  const pendingLeaveCount = useMemo(
    () => companyLeaves.filter((l) => l.status === "pending").length,
    [companyLeaves],
  );

  const presentTodayCount = useMemo(() => {
    const todayStr = dayjs().format("YYYY-MM-DD");
    const seen = new Set<string>();
    for (const row of allAttendance) {
      if (dayjs(row.inTime).format("YYYY-MM-DD") === todayStr) {
        const key = row.fullname ? String(row.fullname) : String(row.id);
        seen.add(key);
      }
    }
    return seen.size;
  }, [allAttendance]);

  const handleTabChange = (_: unknown, v: number) => {
    setTab(v);
    if (isCompanyWidePortal) {
      if (v === 0) navigate("/employee-portal");
      else if (v === 1) navigate("/employee-portal/leave-requests");
      else if (v === 2) navigate("/employee-portal/profiles");
    } else {
      if (v === 0) navigate("/employee-portal");
      else if (v === 1) navigate("/employee-portal/leave-requests");
    }
  };

  const submitLeave = async () => {
    setLeaveError(null);
    if (!leaveForm.startDate || !leaveForm.endDate) {
      setLeaveError("Start and end dates are required.");
      return;
    }
    const res = await fetch(`${API_BASE_URL}/leave-requests`, {
      method: "POST",
      headers: authHeaders,
      body: JSON.stringify({
        type: leaveForm.type,
        startDate: leaveForm.startDate,
        endDate: leaveForm.endDate,
        comment: leaveForm.comment || null,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setLeaveError(data.message || "Failed to submit");
      return;
    }
    setLeaveDialogOpen(false);
    setLeaveForm({ type: LEAVE_TYPES[0], startDate: "", endDate: "", comment: "" });
    loadMyLeaves();
  };

  const approveLeave = useCallback(
    async (id: number) => {
      const res = await fetch(`${API_BASE_URL}/leave-requests/${id}/approve`, {
        method: "PUT",
        headers: authHeaders,
      });
      if (res.ok) loadCompanyLeaves();
    },
    [authHeaders, loadCompanyLeaves],
  );

  const openReject = (id: number) => {
    setRejectId(id);
    setRejectNote("");
    setRejectOpen(true);
  };

  const confirmReject = async () => {
    if (rejectId == null) return;
    const res = await fetch(`${API_BASE_URL}/leave-requests/${rejectId}/reject`, {
      method: "PUT",
      headers: authHeaders,
      body: JSON.stringify({ reviewNote: rejectNote }),
    });
    if (res.ok) {
      setRejectOpen(false);
      setRejectId(null);
      loadCompanyLeaves();
    }
  };

  const openProfile = (u: CompanyUser) => {
    setProfileUser(u);
    setProfileForm({
      role: u.role,
      department: u.department || "",
      jobDesc: u.jobDesc || "",
    });
    setProfileError(null);
    loadHrStatus();
    setProfileOpen(true);
  };

  const saveProfile = async () => {
    if (!profileUser) return;
    setProfileError(null);
    const body: Record<string, string> = {
      department: profileForm.department,
      jobDesc: profileForm.jobDesc,
    };
    if (profileForm.role !== profileUser.role) body.role = profileForm.role;

    const res = await fetch(`${API_BASE_URL}/users/${profileUser.id}`, {
      method: "PATCH",
      headers: authHeaders,
      body: JSON.stringify(body),
    });
    const data = await res.json();
    if (!res.ok) {
      setProfileError(data.message || "Update failed");
      return;
    }
    setProfileOpen(false);
    loadEmployees();
    loadHrStatus();
  };

  const myAttendanceCols: GridColDef<AttendanceRow>[] = useMemo(
    () => [
      {
        field: "inDate",
        headerName: "Date",
        flex: 1,
        minWidth: 110,
        valueGetter: (_, row) => dayjs(row.inTime).format("YYYY-MM-DD"),
      },
      {
        field: "projectName",
        headerName: "Project",
        flex: 1,
        minWidth: 120,
        valueGetter: (_, row) => row.projectName || "—",
      },
      {
        field: "inTime",
        headerName: "Check-in",
        flex: 1,
        minWidth: 100,
        valueGetter: (v) => (v ? dayjs(v as string).format("HH:mm:ss") : "—"),
      },
      {
        field: "outTime",
        headerName: "Check-out",
        flex: 1,
        minWidth: 140,
        renderCell: (params) =>
          !params.row.outTime || params.value === "-" ? (
            <EntranceTimeInput type="out" id={params.row.id} />
          ) : (
            <Typography variant="body2">{dayjs(params.value as string).format("HH:mm:ss")}</Typography>
          ),
      },
      {
        field: "hoursWorked",
        headerName: "Hours",
        width: 90,
        valueGetter: (_, row) =>
          row.hoursWorked != null ? String(row.hoursWorked) : "—",
      },
      { field: "status", headerName: "Status", width: 120 },
    ],
    [],
  );

  const allAttendanceCols: GridColDef<AttendanceRow>[] = useMemo(
    () => [
      {
        field: "fullname",
        headerName: "Employee",
        flex: 1,
        minWidth: 160,
        valueGetter: (_, row) => row.fullname || "—",
      },
      {
        field: "inDate",
        headerName: "Date",
        flex: 1,
        minWidth: 110,
        valueGetter: (_, row) => dayjs(row.inTime).format("YYYY-MM-DD"),
      },
      {
        field: "inTime",
        headerName: "Check-in",
        flex: 1,
        minWidth: 100,
        valueGetter: (v) => (v ? dayjs(v as string).format("HH:mm:ss") : "—"),
      },
      {
        field: "outTime",
        headerName: "Check-out",
        flex: 1,
        minWidth: 100,
        valueGetter: (v) => (v ? dayjs(v as string).format("HH:mm:ss") : "—"),
      },
      {
        field: "hoursWorked",
        headerName: "Hours worked",
        width: 110,
        valueGetter: (_, row) =>
          row.hoursWorked != null ? String(row.hoursWorked) : "—",
      },
      { field: "status", headerName: "Status", width: 120 },
    ],
    [],
  );

  const myLeaveCols: GridColDef<LeaveRow>[] = useMemo(
    () => [
      { field: "type", headerName: "Type", flex: 1, minWidth: 180 },
      { field: "startDate", headerName: "Start", width: 120 },
      { field: "endDate", headerName: "End", width: 120 },
      { field: "days", headerName: "Days", width: 70 },
      { field: "comment", headerName: "Comment", flex: 1, minWidth: 120 },
      {
        field: "status",
        headerName: "Status",
        width: 130,
        renderCell: (p) => statusChip(p.row.status),
      },
    ],
    [],
  );

  const companyLeaveCols: GridColDef<LeaveRow>[] = useMemo(
    () => [
      {
        field: "employee",
        headerName: "Employee",
        flex: 1,
        minWidth: 140,
        valueGetter: (_, row) => row.employee?.fullname || "—",
      },
      { field: "type", headerName: "Type", flex: 1, minWidth: 160 },
      { field: "startDate", headerName: "Start", width: 110 },
      { field: "endDate", headerName: "End", width: 110 },
      { field: "days", headerName: "Days", width: 70 },
      { field: "comment", headerName: "Comment", flex: 1, minWidth: 100 },
      {
        field: "status",
        headerName: "Status",
        width: 120,
        renderCell: (p) => statusChip(p.row.status),
      },
      {
        field: "actions",
        headerName: "Actions",
        width: 200,
        sortable: false,
        renderCell: (p) =>
          p.row.status === "pending" ? (
            <Stack direction="row" spacing={1}>
              <Button size="small" variant="contained" sx={{ bgcolor: GREEN, "&:hover": { bgcolor: "#2db885" } }} onClick={() => approveLeave(p.row.id)}>
                Approve
              </Button>
              <Button size="small" variant="contained" color="error" onClick={() => openReject(p.row.id)}>
                Reject
              </Button>
            </Stack>
          ) : null,
      },
    ],
    [approveLeave],
  );

  const employeeCols: GridColDef<CompanyUser>[] = useMemo(
    () => [
      { field: "fullname", headerName: "Name", flex: 1, minWidth: 160 },
      { field: "email", headerName: "Email", flex: 1, minWidth: 180 },
      { field: "role", headerName: "Role", width: 120 },
      { field: "department", headerName: "Department", flex: 1, minWidth: 120 },
      { field: "jobDesc", headerName: "Job title", flex: 1, minWidth: 140 },
      {
        field: "createdAt",
        headerName: "Join date",
        width: 120,
        valueGetter: (_, row) => (row.createdAt ? dayjs(row.createdAt).format("YYYY-MM-DD") : "—"),
      },
    ],
    [],
  );

  const disableHrOption =
    hrStatus?.hasHr === true && profileUser != null && profileUser.id !== hrStatus.hrUser?.id;

  const roleOptionsForProfile = useMemo(() => {
    const base = [
      { value: "user", label: "User" },
      { value: "visitor", label: "Visitor" },
      { value: "hr", label: "HR" },
    ];
    if (role === "super-admin" || role === "admin") {
      base.push({ value: "admin", label: "Admin" });
      base.push({ value: "super-admin", label: "Super admin" });
    }
    return base;
  }, [role]);

  const canEditThisProfile =
    profileUser &&
    (role === "super-admin" ||
      role === "admin" ||
      (role === "hr" && !["admin", "super-admin"].includes(profileUser.role)));

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 1400, mx: "auto" }}>
      <Typography variant="h5" sx={{ color: NAVY, fontWeight: 700, mb: 2 }}>
        Employee Portal
      </Typography>

      {isHrOnly && (
        <Grid container spacing={2} sx={{ mb: 2 }}>
          <Grid item xs={12} sm={4}>
            <Card sx={{ borderLeft: `4px solid ${NAVY}`, boxShadow: 1 }}>
              <CardContent>
                <Typography variant="subtitle2" color="text.secondary">
                  Total Employees
                </Typography>
                <Typography variant="h4" sx={{ color: NAVY, fontWeight: 700 }}>
                  {employees.length}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card sx={{ borderLeft: `4px solid ${PENDING}`, boxShadow: 1 }}>
              <CardContent>
                <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1}>
                  <Typography variant="subtitle2" color="text.secondary">
                    Pending Leave Requests
                  </Typography>
                  <Chip size="small" label={pendingLeaveCount} sx={{ bgcolor: PENDING, color: "#fff", fontWeight: 700 }} />
                </Stack>
                <Typography variant="h4" sx={{ color: NAVY, fontWeight: 700, mt: 1 }}>
                  {pendingLeaveCount}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
          <Grid item xs={12} sm={4}>
            <Card sx={{ borderLeft: `4px solid ${GREEN}`, boxShadow: 1 }}>
              <CardContent>
                <Typography variant="subtitle2" color="text.secondary">
                  Present Today
                </Typography>
                <Typography variant="h4" sx={{ color: NAVY, fontWeight: 700 }}>
                  {presentTodayCount}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        </Grid>
      )}

      {!isCompanyWidePortal && !activeProject?.id && (
        <Alert severity="warning" sx={{ mb: 2 }}>
          Select an active project in the header to load your attendance.
        </Alert>
      )}

      <Box sx={{ borderBottom: 1, borderColor: "divider", mb: 2 }}>
        <Tabs
          value={tab}
          onChange={handleTabChange}
          textColor="primary"
          indicatorColor="primary"
          sx={{ "& .MuiTab-root": { color: NAVY, fontWeight: 600 } }}
        >
          {!isCompanyWidePortal ? (
            <>
              <Tab label="My Attendance" />
              <Tab label="My Leave Requests" />
            </>
          ) : (
            <>
              <Tab label="All Attendance" />
              <Tab label="Leave Requests" />
              <Tab label="Employee Profiles" />
            </>
          )}
        </Tabs>
      </Box>

      {!isCompanyWidePortal && tab === 0 && (
        <Box sx={{ height: 520, width: "100%" }}>
          <DataGrid
            rows={myAttendance}
            columns={myAttendanceCols}
            getRowId={(r) => r.id}
            disableRowSelectionOnClick
            pageSizeOptions={[10, 25]}
            sx={{ borderColor: NAVY }}
          />
        </Box>
      )}

      {!isCompanyWidePortal && tab === 1 && (
        <Stack spacing={2}>
          <Button variant="contained" onClick={() => setLeaveDialogOpen(true)} sx={{ alignSelf: "flex-start", bgcolor: NAVY, "&:hover": { bgcolor: "#0f1f36" } }}>
            Request leave
          </Button>
          <Box sx={{ height: 480, width: "100%" }}>
            <DataGrid
              rows={myLeaves}
              columns={myLeaveCols}
              getRowId={(r) => r.id}
              disableRowSelectionOnClick
              pageSizeOptions={[10, 25]}
            />
          </Box>
        </Stack>
      )}

      {isCompanyWidePortal && tab === 0 && (
        <Stack spacing={2}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2} flexWrap="wrap">
            <TextField
              label="Filter by employee name"
              value={empNameFilter}
              onChange={(e) => setEmpNameFilter(e.target.value)}
              size="small"
            />
            <TextField
              label="Start date"
              type="date"
              value={attStart}
              onChange={(e) => setAttStart(e.target.value)}
              size="small"
              InputLabelProps={{ shrink: true }}
            />
            <TextField
              label="End date"
              type="date"
              value={attEnd}
              onChange={(e) => setAttEnd(e.target.value)}
              size="small"
              InputLabelProps={{ shrink: true }}
            />
            <Button variant="outlined" onClick={() => loadAllAttendance()} sx={{ borderColor: NAVY, color: NAVY }}>
              Apply filters
            </Button>
          </Stack>
          <Box sx={{ height: 520, width: "100%" }}>
            <DataGrid
              rows={allAttendance}
              columns={allAttendanceCols}
              getRowId={(r) => r.id}
              disableRowSelectionOnClick
              pageSizeOptions={[10, 25]}
            />
          </Box>
        </Stack>
      )}

      {isCompanyWidePortal && tab === 1 && (
        <Stack spacing={2}>
          <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
            <FormControl size="small" sx={{ minWidth: 180 }}>
              <InputLabel>Status</InputLabel>
              <Select
                label="Status"
                value={leaveStatusFilter}
                onChange={(e) => setLeaveStatusFilter(e.target.value)}
              >
                <MenuItem value="">All</MenuItem>
                <MenuItem value="pending">Pending</MenuItem>
                <MenuItem value="approved">Approved</MenuItem>
                <MenuItem value="rejected">Rejected</MenuItem>
              </Select>
            </FormControl>
            <FormControl size="small" sx={{ minWidth: 220 }}>
              <InputLabel>Employee</InputLabel>
              <Select
                label="Employee"
                value={leaveEmployeeFilter}
                onChange={(e) => setLeaveEmployeeFilter(e.target.value)}
              >
                <MenuItem value="">All</MenuItem>
                {employees.map((e) => (
                  <MenuItem key={e.id} value={String(e.id)}>
                    {e.fullname}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <Button variant="outlined" onClick={() => loadCompanyLeaves()} sx={{ borderColor: NAVY, color: NAVY }}>
              Apply
            </Button>
          </Stack>
          <Box sx={{ height: 520, width: "100%" }}>
            <DataGrid
              rows={companyLeaves}
              columns={companyLeaveCols}
              getRowId={(r) => r.id}
              disableRowSelectionOnClick
              pageSizeOptions={[10, 25]}
            />
          </Box>
        </Stack>
      )}

      {isCompanyWidePortal && tab === 2 && (
        <Box sx={{ height: 560, width: "100%" }}>
          <DataGrid
            rows={employees}
            columns={employeeCols}
            getRowId={(r) => r.id}
            onRowClick={(p) => openProfile(p.row as CompanyUser)}
            disableRowSelectionOnClick
            sx={{ "& .MuiDataGrid-row": { cursor: "pointer" } }}
            pageSizeOptions={[10, 25]}
          />
        </Box>
      )}

      <Dialog open={leaveDialogOpen} onClose={() => setLeaveDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ color: NAVY }}>Request leave</DialogTitle>
        <DialogContent>
          <Stack spacing={2} sx={{ mt: 1 }}>
            {leaveError && <Alert severity="error">{leaveError}</Alert>}
            <FormControl fullWidth>
              <InputLabel>Type</InputLabel>
              <Select
                label="Type"
                value={leaveForm.type}
                onChange={(e) => setLeaveForm((f) => ({ ...f, type: e.target.value }))}
              >
                {LEAVE_TYPES.map((t) => (
                  <MenuItem key={t} value={t}>
                    {t}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
            <TextField
              label="Start date"
              type="date"
              value={leaveForm.startDate}
              onChange={(e) => setLeaveForm((f) => ({ ...f, startDate: e.target.value }))}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="End date"
              type="date"
              value={leaveForm.endDate}
              onChange={(e) => setLeaveForm((f) => ({ ...f, endDate: e.target.value }))}
              InputLabelProps={{ shrink: true }}
              fullWidth
            />
            <TextField
              label="Comment"
              value={leaveForm.comment}
              onChange={(e) => setLeaveForm((f) => ({ ...f, comment: e.target.value }))}
              multiline
              minRows={3}
              fullWidth
            />
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setLeaveDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={submitLeave} sx={{ bgcolor: GREEN }}>
            Submit
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={rejectOpen} onClose={() => setRejectOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Reject leave request</DialogTitle>
        <DialogContent>
          <TextField
            label="Rejection note"
            value={rejectNote}
            onChange={(e) => setRejectNote(e.target.value)}
            multiline
            minRows={3}
            fullWidth
            sx={{ mt: 1 }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setRejectOpen(false)}>Cancel</Button>
          <Button variant="contained" color="error" onClick={confirmReject}>
            Confirm reject
          </Button>
        </DialogActions>
      </Dialog>

      <Dialog open={profileOpen} onClose={() => setProfileOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ color: NAVY }}>Employee profile</DialogTitle>
        <DialogContent>
          {profileUser && (
            <Stack spacing={2} sx={{ mt: 1 }}>
              {profileError && <Alert severity="error">{profileError}</Alert>}
              <Typography variant="body2">
                <strong>Email:</strong> {profileUser.email}
              </Typography>
              <Typography variant="body2">
                <strong>Company:</strong> {decodedToken.companyName}
              </Typography>
              <Tooltip title="Only one user per company can have the HR role.">
                <FormControl fullWidth disabled={!canEditThisProfile}>
                  <InputLabel>Role</InputLabel>
                  <Select
                    label="Role"
                    value={profileForm.role}
                    onChange={(e) => setProfileForm((f) => ({ ...f, role: e.target.value }))}
                  >
                    {roleOptionsForProfile.map((o) => (
                      <MenuItem
                        key={o.value}
                        value={o.value}
                        disabled={o.value === "hr" && !!disableHrOption}
                      >
                        {o.label}
                        {o.value === "hr" ? " (max 1 per company)" : ""}
                      </MenuItem>
                    ))}
                  </Select>
                </FormControl>
              </Tooltip>
              {disableHrOption && profileForm.role === "hr" && (
                <Alert severity="info">This company already has an HR user. Assign HR only after changing the current HR&apos;s role.</Alert>
              )}
              <TextField
                label="Department"
                value={profileForm.department}
                onChange={(e) => setProfileForm((f) => ({ ...f, department: e.target.value }))}
                fullWidth
                disabled={!canEditThisProfile}
              />
              <TextField
                label="Job description"
                value={profileForm.jobDesc}
                onChange={(e) => setProfileForm((f) => ({ ...f, jobDesc: e.target.value }))}
                multiline
                minRows={2}
                fullWidth
                disabled={!canEditThisProfile}
              />
            </Stack>
          )}
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setProfileOpen(false)}>Close</Button>
          {canEditThisProfile && (
            <Button variant="contained" onClick={saveProfile} sx={{ bgcolor: NAVY }}>
              Save
            </Button>
          )}
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default EmployeePortal;
