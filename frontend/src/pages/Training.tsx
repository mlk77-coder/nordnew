import { SchoolRounded } from "@mui/icons-material";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Tab,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Tabs,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { API_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";
import { downloadTrainingCertificate } from "../utils/trainingCertificatePdf";
import TrainingCoursePlayer from "../training/TrainingCoursePlayer";
import AdminCourseManager from "./AdminCourseManager";

const PRIMARY = "#172E4E";
const SECONDARY = "#36D399";

type CourseRow = {
  id: number;
  title: string;
  description: string;
  category: string;
  standard: string;
  level: string;
  passScore?: number;
  moduleCount: number;
  lessonCount: number;
  quizCount: number;
  enrollment: {
    status: string;
    overallScore: number | null;
    certificateId: string | null;
    completedAt: string | null;
  } | null;
};

type CertRow = {
  certificateId: string;
  completedAt: string;
  overallScore: number;
  courseTitle: string;
  category?: string;
  standard?: string;
  courseId: number;
};

const Training = () => {
  const { t } = useTranslation();
  const { token, decodedToken } = useToken();
  const isAdmin =
    decodedToken.role === "admin" || decodedToken.role === "super-admin";

  const [tab, setTab] = useState(0);
  const [courses, setCourses] = useState<CourseRow[]>([]);
  const [certs, setCerts] = useState<CertRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [certsLoading, setCertsLoading] = useState(false);
  const [activeCourseId, setActiveCourseId] = useState<number | null>(null);

  const authHeaders = useMemo(
    () => ({
      Authorization: `Bearer ${token}`,
      "Content-Type": "application/json",
    }),
    [token],
  );

  const loadCourses = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/training-courses`, { headers: authHeaders });
      if (res.ok) {
        const data = await res.json();
        setCourses(Array.isArray(data) ? data : []);
      }
    } finally {
      setLoading(false);
    }
  }, [authHeaders]);

  const loadCerts = useCallback(async () => {
    setCertsLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/training-courses/certificates`, {
        headers: authHeaders,
      });
      if (res.ok) {
        const data = await res.json();
        setCerts(Array.isArray(data) ? data : []);
      }
    } finally {
      setCertsLoading(false);
    }
  }, [authHeaders]);

  useEffect(() => {
    void loadCourses();
  }, [loadCourses]);

  useEffect(() => {
    if (tab === 1) void loadCerts();
  }, [tab, loadCerts]);

  if (activeCourseId != null) {
    return (
      <TrainingCoursePlayer
        courseId={activeCourseId}
        token={token}
        userName={decodedToken.fullname || t("training.learner_default")}
        onExit={() => {
          setActiveCourseId(null);
          void loadCourses();
          void loadCerts();
        }}
      />
    );
  }

  return (
    <Stack gap={3}>
      <Box
        sx={{
          p: 3,
          borderRadius: 2,
          background: `linear-gradient(135deg, ${PRIMARY} 0%, #1e3d66 100%)`,
        }}
      >
        <Stack direction="row" alignItems="center" gap={2}>
          <SchoolRounded sx={{ fontSize: 40, color: SECONDARY }} />
          <Box>
            <Typography variant="h5" fontWeight={900} color="white">
              {t("training.portal_title")}
            </Typography>
            <Typography fontSize={14} sx={{ color: "rgba(255,255,255,0.7)" }}>
              {t("training.portal_subtitle", { company: decodedToken.companyName })}
            </Typography>
          </Box>
        </Stack>
      </Box>

      <Tabs
        value={tab}
        onChange={(_, v) => setTab(v)}
        sx={{
          borderBottom: 1,
          borderColor: "divider",
          "& .MuiTab-root": { fontWeight: 700 },
          "& .Mui-selected": { color: `${PRIMARY} !important` },
        }}
      >
        <Tab label={t("training.tab_courses")} />
        <Tab label={t("training.tab_certificates")} />
        {isAdmin && <Tab label={t("training.tab_manage")} />}
      </Tabs>

      {tab === 0 && (
        <>
          {loading ? (
            <LinearProgress sx={{ "& .MuiLinearProgress-bar": { bgcolor: SECONDARY } }} />
          ) : !courses.length ? (
            <Alert severity="info">{t("training.no_courses")}</Alert>
          ) : (
            <Stack gap={2}>
              {courses.map((c) => {
                const e = c.enrollment;
                return (
                  <Card
                    key={c.id}
                    variant="outlined"
                    sx={{
                      cursor: "pointer",
                      borderColor: e?.status === "completed" ? SECONDARY : "divider",
                      "&:hover": { borderColor: PRIMARY, bgcolor: "rgba(23,46,78,0.02)" },
                    }}
                    onClick={() => setActiveCourseId(c.id)}
                  >
                    <CardContent>
                      <Stack direction={{ xs: "column", sm: "row" }} gap={2} alignItems={{ sm: "center" }}>
                        <Box flex={1}>
                          <Typography fontWeight={800} sx={{ color: PRIMARY }}>
                            {c.title}
                          </Typography>
                          <Typography variant="body2" color="text.secondary">
                            {c.description || "—"}
                          </Typography>
                          <Stack direction="row" gap={1} mt={1} flexWrap="wrap">
                            <Chip size="small" label={e?.status || "not-started"} />
                            {c.category && <Chip size="small" variant="outlined" label={c.category} />}
                            <Chip
                              size="small"
                              label={`${c.moduleCount} modules · ${c.quizCount} quiz sets`}
                            />
                          </Stack>
                        </Box>
                        <Button variant="contained" sx={{ bgcolor: PRIMARY, whiteSpace: "nowrap" }}>
                          {t("training.open")}
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                );
              })}
            </Stack>
          )}
        </>
      )}

      {tab === 1 && (
        <>
          {certsLoading ? (
            <LinearProgress sx={{ "& .MuiLinearProgress-bar": { bgcolor: SECONDARY } }} />
          ) : !certs.length ? (
            <Alert severity="info">{t("training.no_certificates_yet")}</Alert>
          ) : (
            <Table size="small">
              <TableHead>
                <TableRow sx={{ bgcolor: "rgba(23,46,78,0.06)" }}>
                  <TableCell sx={{ fontWeight: 800, color: PRIMARY }}>{t("training.course_header")}</TableCell>
                  <TableCell sx={{ fontWeight: 800, color: PRIMARY }}>{t("training.certificate_id")}</TableCell>
                  <TableCell sx={{ fontWeight: 800, color: PRIMARY }}>{t("training.completed_at")}</TableCell>
                  <TableCell sx={{ fontWeight: 800, color: PRIMARY }}>{t("training.score")}</TableCell>
                  <TableCell align="right" sx={{ fontWeight: 800, color: PRIMARY }}>
                    {t("training.pdf_header")}
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {certs.map((row) => (
                  <TableRow key={row.certificateId + row.courseId} hover>
                    <TableCell>{row.courseTitle}</TableCell>
                    <TableCell>
                      <Typography variant="body2" fontFamily="monospace">
                        {row.certificateId}
                      </Typography>
                    </TableCell>
                    <TableCell>
                      {row.completedAt ? new Date(row.completedAt).toLocaleString() : "—"}
                    </TableCell>
                    <TableCell>{row.overallScore}%</TableCell>
                    <TableCell align="right">
                      <Button
                        size="small"
                        variant="outlined"
                        onClick={() =>
                          downloadTrainingCertificate({
                            recipientName: decodedToken.fullname || t("training.learner_default"),
                            courseTitle: row.courseTitle || "Course",
                            certificateId: row.certificateId,
                            completedAt: row.completedAt
                              ? new Date(row.completedAt).toLocaleString()
                              : "",
                            score: row.overallScore ?? 0,
                          })
                        }
                        sx={{ borderColor: SECONDARY, color: PRIMARY }}
                      >
                        {t("training.download")}
                      </Button>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          )}
        </>
      )}

      {tab === 2 && isAdmin && <AdminCourseManager />}
    </Stack>
  );
};

export default Training;
