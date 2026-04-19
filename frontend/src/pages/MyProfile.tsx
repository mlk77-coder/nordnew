import { useCallback, useEffect, useState } from "react";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { API_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";

const NAVY = "#172E4E";
const GREEN = "#36D399";

const MyProfile = () => {
  const { token, decodedToken } = useToken();
  const [fullname, setFullname] = useState("");
  const [phone, setPhone] = useState("");
  const [department, setDepartment] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const load = useCallback(async () => {
    if (!token) return;
    setLoading(true);
    setError(null);
    const res = await fetch(`${API_BASE_URL}/users`, {
      headers: { Authorization: `Bearer ${token}` },
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.message || "Failed to load profile");
      setLoading(false);
      return;
    }
    const me = Array.isArray(data)
      ? data.find((u: { id: number }) => u.id === decodedToken.id)
      : null;
    if (me) {
      setFullname(me.fullname || "");
      setPhone(me.phone || "");
      setDepartment(me.department || "");
      setJobDesc(me.jobDesc || "");
    }
    setLoading(false);
  }, [token, decodedToken.id]);

  useEffect(() => {
    void load();
  }, [load]);

  const save = async () => {
    setError(null);
    setSuccess(null);
    const res = await fetch(`${API_BASE_URL}/users/profile`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        fullname: fullname.trim(),
        phone: phone || null,
        department,
        jobDesc,
      }),
    });
    const data = await res.json();
    if (!res.ok) {
      setError(data.message || "Update failed");
      return;
    }
    setSuccess("Profile updated");
    void load();
  };

  return (
    <Box sx={{ p: { xs: 2, md: 3 }, maxWidth: 640, mx: "auto" }}>
      <Typography variant="h5" sx={{ color: NAVY, fontWeight: 700, mb: 2 }}>
        My profile
      </Typography>
      <Card elevation={2}>
        <CardContent>
          {loading ? (
            <Typography>Loading…</Typography>
          ) : (
            <Stack spacing={2}>
              {error && <Alert severity="error">{error}</Alert>}
              {success && <Alert severity="success">{success}</Alert>}
              <TextField
                label="Email"
                value={decodedToken.email || ""}
                fullWidth
                disabled
                helperText="Email cannot be changed here"
              />
              <TextField
                label="Role"
                value={decodedToken.role || ""}
                fullWidth
                disabled
              />
              <TextField
                label="Company"
                value={decodedToken.companyName || ""}
                fullWidth
                disabled
              />
              <TextField
                label="Full name"
                value={fullname}
                onChange={(e) => setFullname(e.target.value)}
                fullWidth
              />
              <TextField
                label="Phone"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                fullWidth
              />
              <TextField
                label="Department"
                value={department}
                onChange={(e) => setDepartment(e.target.value)}
                fullWidth
              />
              <TextField
                label="Job description"
                value={jobDesc}
                onChange={(e) => setJobDesc(e.target.value)}
                multiline
                minRows={2}
                fullWidth
              />
              <Button
                variant="contained"
                onClick={() => void save()}
                sx={{ alignSelf: "flex-start", bgcolor: GREEN, color: "#fff", "&:hover": { bgcolor: "#2db885" } }}
              >
                Save changes
              </Button>
            </Stack>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default MyProfile;
