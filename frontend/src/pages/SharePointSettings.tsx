import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  FormControl,
  InputLabel,
  MenuItem,
  Select,
  Stack,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";
import { API_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";

const NAVY = "#172E4E";
const GREEN = "#36D399";

const MODULES: { key: string; label: string }[] = [
  { key: "incidents", label: "Incidents" },
  { key: "riskAssessments", label: "Risk Assessments" },
  { key: "jsa", label: "JSA" },
  { key: "permitToWork", label: "Permit to Work" },
  { key: "hazop", label: "HAZOP" },
  { key: "minutesOfMeeting", label: "Minutes of Meeting" },
  { key: "sds", label: "SDS" },
];

type SpList = { id: string; name: string; webUrl?: string | null };

async function readJson<T = Record<string, unknown>>(res: Response): Promise<T> {
  const text = await res.text();
  if (!text) return {} as T;
  try {
    return JSON.parse(text) as T;
  } catch {
    throw new Error(text.slice(0, 200) || "Invalid server response");
  }
}

const SharePointSettings = () => {
  const { token } = useToken();
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [autoCreating, setAutoCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [lists, setLists] = useState<SpList[]>([]);
  const [mapping, setMapping] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<{
    msConnected: boolean;
    hasMapping: boolean;
  } | null>(null);

  const headers = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }),
    [token],
  );

  /**
   * Loads status + list catalog. Use `fullPage` on first paint only; otherwise the UI stays mounted
   * so Save / Refresh do not replace the whole page with a spinner.
   */
  const load = useCallback(
    async (options?: { fullPage?: boolean }) => {
      if (!token) {
        setError("You must be signed in to manage SharePoint.");
        setLoading(false);
        return;
      }
      const fullPage = options?.fullPage ?? false;
      if (fullPage) setLoading(true);
      else setRefreshing(true);
      setError(null);
      try {
        const [st, ls] = await Promise.all([
          fetch(`${API_BASE_URL}/companies/sharepoint/status`, { headers }),
          fetch(`${API_BASE_URL}/companies/sharepoint/lists`, { headers }),
        ]);
        const stData = await readJson<{
          message?: string;
          msConnected?: boolean;
          hasMapping?: boolean;
          spListMapping?: Record<string, string> | null;
        }>(st);
        if (!st.ok) throw new Error(stData.message || "Failed to load SharePoint status");
        setStatus({
          msConnected: !!stData.msConnected,
          hasMapping: !!stData.hasMapping,
        });
        if (stData.spListMapping && typeof stData.spListMapping === "object") {
          setMapping(stData.spListMapping);
        }

        const lsData = await readJson<{ message?: string; lists?: SpList[] }>(ls);
        if (!ls.ok) {
          setLists([]);
          // 400: site not provisioned / token issue — keep UI usable; 403: show error
          if (ls.status === 400) {
            setError(lsData.message || "SharePoint lists are not available yet.");
          } else if (ls.status === 403) {
            throw new Error(lsData.message || "You do not have permission to load lists.");
          } else {
            throw new Error(lsData.message || "Failed to load SharePoint lists");
          }
        } else {
          setLists(Array.isArray(lsData.lists) ? lsData.lists : []);
          setError(null);
        }
      } catch (e: unknown) {
        setError(e instanceof Error ? e.message : "Failed to load");
      } finally {
        if (fullPage) setLoading(false);
        else setRefreshing(false);
      }
    },
    [token, headers],
  );

  useEffect(() => {
    load({ fullPage: true });
  }, [load]);

  const saveMapping = async () => {
    if (!token) {
      setError("You must be signed in to save.");
      return;
    }
    setSaving(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch(`${API_BASE_URL}/companies/sharepoint/mapping`, {
        method: "POST",
        headers,
        body: JSON.stringify(mapping),
      });
      const data = await readJson<{
        message?: string;
        spListMapping?: Record<string, string>;
        isComplete?: boolean;
      }>(res);
      if (!res.ok) throw new Error(data.message || "Save failed");
      setSuccess("Mapping saved.");
      if (data.spListMapping && typeof data.spListMapping === "object") {
        setMapping(data.spListMapping);
      }
      if (typeof data.isComplete === "boolean") {
        setStatus((prev) => (prev ? { ...prev, hasMapping: data.isComplete! } : prev));
      }
      await load({ fullPage: false });
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Save failed");
    } finally {
      setSaving(false);
    }
  };

  const refreshLists = () => load({ fullPage: false });

  const autoCreate = async () => {
    if (!token) {
      setError("You must be signed in.");
      return;
    }
    setAutoCreating(true);
    setError(null);
    setSuccess(null);
    try {
      const res = await fetch(`${API_BASE_URL}/companies/sharepoint/auto-create`, {
        method: "POST",
        headers,
      });
      const data = await readJson<{
        message?: string;
        spListMapping?: Record<string, string>;
        missingLists?: string[];
      }>(res);
      if (!res.ok) throw new Error(data.message || "Provisioning failed");

      if (data.missingLists && data.missingLists.length > 0) {
        setSuccess(
          `Connected! ${data.missingLists.length} list(s) need to be created manually in SharePoint. ` +
          `Go to https://nordsafe.sharepoint.com → New → List, and create: ${data.missingLists.join(", ")}`
        );
      } else {
        setSuccess(data.message || "Lists created.");
      }

      if (data.spListMapping) setMapping(data.spListMapping);
      await load({ fullPage: false });
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Provisioning failed");
    } finally {
      setAutoCreating(false);
    }
  };

  if (loading) {
    return (
      <Box display="flex" justifyContent="center" p={4}>
        <CircularProgress sx={{ color: GREEN }} />
      </Box>
    );
  }

  if (!status?.msConnected) {
    return (
      <Box p={3}>
        <Alert severity="info">
          Connect Microsoft 365 first (Sign in with Microsoft). After connection, return here to map
          SharePoint lists.
        </Alert>
      </Box>
    );
  }

  return (
    <Box p={3} maxWidth={900}>
      <Typography variant="h5" fontWeight={700} sx={{ color: NAVY }} gutterBottom>
        SharePoint configuration
      </Typography>
      <Typography variant="body2" color="text.secondary" mb={2}>
        Map each NordSafe module to a list in your Microsoft 365 site, or create NordSafe lists
        automatically.
      </Typography>

      {error && (
        <Alert severity="error" sx={{ mb: 2 }} onClose={() => setError(null)}>
          {error}
        </Alert>
      )}
      {success && (
        <Alert severity="success" sx={{ mb: 2 }} onClose={() => setSuccess(null)}>
          {success}
        </Alert>
      )}

   

      <Card variant="outlined" sx={{ borderColor: "divider", mb: 2 }}>
        <CardContent>
          <Typography fontWeight={600} sx={{ color: NAVY }} gutterBottom>
            Quick setup
          </Typography>
          <Button
            type="button"
            variant="contained"
            onClick={() => void autoCreate()}
            disabled={autoCreating}
            sx={{ bgcolor: GREEN, color: NAVY, "&:hover": { bgcolor: "#2ec98a" } }}
          >
            {autoCreating ? <CircularProgress size={22} color="inherit" /> : "Create new NordSafe lists automatically"}
          </Button>
        </CardContent>
      </Card>

      <Divider sx={{ my: 2 }} />

      <Typography fontWeight={600} sx={{ color: NAVY }} gutterBottom>
        Manual mapping
      </Typography>
      <Stack spacing={2}>
        {MODULES.map((m) => (
          <FormControl key={m.key} fullWidth size="small">
            <InputLabel id={`sp-${m.key}`}>{m.label}</InputLabel>
            <Select
              labelId={`sp-${m.key}`}
              label={m.label}
              value={mapping[m.key] || ""}
              onChange={(e) =>
                setMapping((prev) => ({ ...prev, [m.key]: e.target.value as string }))
              }
            >
              <MenuItem value="">
                <em>Select SharePoint list</em>
              </MenuItem>
              {lists.map((l) => (
                <MenuItem key={l.id} value={l.id}>
                  {l.name}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
        ))}
      </Stack>

      <Box mt={3} display="flex" gap={2} flexWrap="wrap" alignItems="center">
        <Button
          type="button"
          variant="contained"
          onClick={() => void saveMapping()}
          disabled={saving || refreshing}
          sx={{ bgcolor: NAVY, "&:hover": { bgcolor: "#0f1f36" } }}
        >
          {saving ? "Saving…" : "Save mapping"}
        </Button>
        <Button
          type="button"
          variant="outlined"
          onClick={() => void refreshLists()}
          disabled={refreshing || saving}
          startIcon={refreshing ? <CircularProgress size={18} sx={{ color: NAVY }} /> : undefined}
          sx={{ borderColor: NAVY, color: NAVY }}
        >
          {refreshing ? "Refreshing…" : "Refresh lists"}
        </Button>
      </Box>
    </Box>
  );
};

export default SharePointSettings;
