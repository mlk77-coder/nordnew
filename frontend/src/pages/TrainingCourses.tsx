import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
} from "@mui/material";
import {
  SchoolRounded,
  PlayCircleOutline,
  CheckCircle,
} from "@mui/icons-material";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";
import { useAlert } from "../context/AlertContext";

const PRIMARY = "#172E4E";
const SECONDARY = "#36D399";

interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  standard: string;
  level: string;
  estimatedDuration: number;
  moduleCount: number;
  lessonCount: number;
  quizCount: number;
  enrollment: {
    status: string;
    overallScore: number | null;
    certificateId: string | null;
  } | null;
}

const TrainingCourses = () => {
  const { token } = useToken();
  const { showAlert } = useAlert();
  const navigate = useNavigate();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/training-courses`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setCourses(data);
      } else {
        showAlert("Failed to load courses", "error");
      }
    } catch (err) {
      showAlert("Network error", "error");
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (status: string | undefined) => {
    if (!status || status === "not-started") return "default";
    if (status === "completed") return "success";
    if (status === "in-progress") return "warning";
    if (status === "failed") return "error";
    return "default";
  };

  const getStatusLabel = (status: string | undefined) => {
    if (!status || status === "not-started") return "Not Started";
    if (status === "completed") return "Completed";
    if (status === "in-progress") return "In Progress";
    if (status === "failed") return "Failed";
    return status;
  };

  if (loading) {
    return <LinearProgress sx={{ "& .MuiLinearProgress-bar": { bgcolor: SECONDARY } }} />;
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
              Training Courses
            </Typography>
            <Typography fontSize={14} sx={{ color: "rgba(255,255,255,0.7)" }}>
              Complete courses to earn certificates
            </Typography>
          </Box>
        </Stack>
      </Box>

      {courses.length === 0 ? (
        <Card>
          <CardContent>
            <Typography color="text.secondary">
              No courses available yet. Check back later!
            </Typography>
          </CardContent>
        </Card>
      ) : (
        <Stack gap={2}>
          {courses.map((course) => (
            <Card
              key={course.id}
              variant="outlined"
              sx={{
                cursor: "pointer",
                borderColor:
                  course.enrollment?.status === "completed" ? SECONDARY : "divider",
                "&:hover": { borderColor: PRIMARY, bgcolor: "rgba(23,46,78,0.02)" },
              }}
              onClick={() => navigate(`/training-courses/${course.id}`)}
            >
              <CardContent>
                <Stack direction={{ xs: "column", sm: "row" }} gap={2} alignItems={{ sm: "center" }}>
                  {course.enrollment?.status === "completed" ? (
                    <CheckCircle sx={{ fontSize: 40, color: SECONDARY }} />
                  ) : (
                    <PlayCircleOutline sx={{ fontSize: 40, color: PRIMARY }} />
                  )}
                  <Box flex={1}>
                    <Typography fontWeight={800} sx={{ color: PRIMARY }}>
                      {course.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary" noWrap>
                      {course.description}
                    </Typography>
                    <Stack direction="row" gap={1} mt={1} flexWrap="wrap">
                      <Chip
                        size="small"
                        label={getStatusLabel(course.enrollment?.status)}
                        color={getStatusColor(course.enrollment?.status)}
                      />
                      {course.category && (
                        <Chip size="small" variant="outlined" label={course.category} />
                      )}
                      {course.standard && (
                        <Chip size="small" variant="outlined" label={course.standard} />
                      )}
                      <Chip
                        size="small"
                        variant="outlined"
                        label={`${course.moduleCount} modules`}
                      />
                      <Chip
                        size="small"
                        variant="outlined"
                        label={`${course.lessonCount} lessons`}
                      />
                      {course.estimatedDuration && (
                        <Chip
                          size="small"
                          variant="outlined"
                          label={`${course.estimatedDuration} min`}
                        />
                      )}
                    </Stack>
                    {course.enrollment?.overallScore && (
                      <Typography variant="caption" color="text.secondary" mt={1}>
                        Score: {course.enrollment.overallScore}%
                      </Typography>
                    )}
                  </Box>
                  <Button variant="contained" sx={{ bgcolor: PRIMARY, whiteSpace: "nowrap" }}>
                    {course.enrollment?.status === "completed" ? "Review" : "Start"}
                  </Button>
                </Stack>
              </CardContent>
            </Card>
          ))}
        </Stack>
      )}
    </Stack>
  );
};

export default TrainingCourses;
