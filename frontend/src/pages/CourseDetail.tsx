import { useEffect, useState, useRef } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  LinearProgress,
  Stack,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
} from "@mui/material";
import {
  ExpandMore,
  PlayCircleOutline,
  CheckCircle,
  Lock,
  Quiz,
} from "@mui/icons-material";
import { API_BASE_URL, UPLOADS_FILE_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";
import { useAlert } from "../context/AlertContext";
import { downloadTrainingCertificate } from "../utils/trainingCertificatePdf";

const PRIMARY = "#172E4E";
const SECONDARY = "#36D399";
const PASS_SCORE = 80;

interface Quiz {
  id: number;
  question: string;
  options: string[];
  order: number;
}

interface Lesson {
  id: number;
  title: string;
  description: string;
  videoFileName: string | null;
  youtubeId: string | null;
  duration: number;
  watchUnlockPercent: number;
  order: number;
  progress: {
    watchProgressPercent: number;
    completed: boolean;
  };
}

interface Module {
  id: number;
  title: string;
  description: string;
  order: number;
  progress: {
    status: string;
    quizScore?: number;
    completedAt?: string;
  };
  lessons: Lesson[];
  quizzes: Quiz[];
}

interface CourseDetail {
  id: number;
  title: string;
  description: string;
  category: string;
  standard: string;
  level: string;
  enrollment: {
    status: string;
    overallScore: number | null;
    certificateId: string | null;
    completedAt: string | null;
  };
  modules: Module[];
}

const CourseDetail = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const { token, decodedToken } = useToken();
  const { showAlert } = useAlert();
  const navigate = useNavigate();

  const [course, setCourse] = useState<CourseDetail | null>(null);
  const [loading, setLoading] = useState(true);
  const [selectedLesson, setSelectedLesson] = useState<{
    moduleId: number;
    lesson: Lesson;
  } | null>(null);
  const [selectedQuiz, setSelectedQuiz] = useState<Module | null>(null);
  const [watchProgress, setWatchProgress] = useState(0);
  const [quizAnswers, setQuizAnswers] = useState<number[]>([]);
  const [quizStep, setQuizStep] = useState(0);
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const progressDebounce = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    loadCourse();
  }, [courseId]);

  const loadCourse = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/training-courses/${courseId}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setCourse(data);
      } else {
        showAlert("Failed to load course", "error");
      }
    } catch (err) {
      showAlert("Network error", "error");
    } finally {
      setLoading(false);
    }
  };

  const saveProgress = async (moduleId: number, lessonId: number, pct: number) => {
    try {
      await fetch(
        `${API_BASE_URL}/training-courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/progress`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ watchProgressPercent: pct }),
        }
      );
    } catch (err) {
      console.error("Failed to save progress:", err);
    }
  };

  const onVideoTimeUpdate = (e: React.SyntheticEvent<HTMLVideoElement>) => {
    const el = e.currentTarget;
    if (!el.duration || !isFinite(el.duration)) return;
    const pct = Math.min(100, (el.currentTime / el.duration) * 100);
    setWatchProgress(pct);

    if (progressDebounce.current) clearTimeout(progressDebounce.current);
    progressDebounce.current = setTimeout(() => {
      if (selectedLesson) {
        saveProgress(selectedLesson.moduleId, selectedLesson.lesson.id, pct);
      }
    }, 2000);
  };

  const submitQuiz = async () => {
    if (!selectedQuiz) return;

    if (quizAnswers.length < selectedQuiz.quizzes.length) {
      showAlert("Please answer all questions", "error");
      return;
    }

    try {
      const res = await fetch(
        `${API_BASE_URL}/training-courses/${courseId}/modules/${selectedQuiz.id}/complete`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({ answers: quizAnswers }),
        }
      );

      const data = await res.json();
      if (!res.ok) {
        showAlert(data.message || "Failed to submit quiz", "error");
        return;
      }

      setQuizSubmitted(true);

      if (data.status === "failed") {
        showAlert(`Quiz score: ${data.quizScore}%. You need ${PASS_SCORE}% to pass.`, "error");
      } else if (data.courseCompleted) {
        showAlert("Congratulations! Course completed!", "success");
        downloadTrainingCertificate({
          recipientName: decodedToken.fullname || "Learner",
          courseTitle: course?.title || "Course",
          certificateId: data.certificateId,
          completedAt: new Date().toLocaleString(),
          score: data.overallScore || data.quizScore,
        });
      } else {
        showAlert(`Module completed! Score: ${data.quizScore}%`, "success");
      }

      loadCourse();
      setSelectedQuiz(null);
      setQuizAnswers([]);
      setQuizStep(0);
      setQuizSubmitted(false);
    } catch (err) {
      showAlert("Failed to submit quiz", "error");
    }
  };

  const canTakeQuiz = (module: Module) => {
    return module.lessons.every((lesson) => lesson.progress.completed);
  };

  if (loading) {
    return <LinearProgress sx={{ "& .MuiLinearProgress-bar": { bgcolor: SECONDARY } }} />;
  }

  if (!course) {
    return (
      <Alert severity="error">Course not found</Alert>
    );
  }

  // Lesson Player View
  if (selectedLesson) {
    const videoSrc = selectedLesson.lesson.videoFileName
      ? `${UPLOADS_FILE_BASE_URL}/training/${selectedLesson.lesson.videoFileName}`
      : null;

    return (
      <Stack gap={2} maxWidth={900} mx="auto">
        <Button variant="text" onClick={() => setSelectedLesson(null)} sx={{ color: PRIMARY }}>
          ← Back to Course
        </Button>

        <Typography variant="h5" fontWeight={800} sx={{ color: PRIMARY }}>
          {selectedLesson.lesson.title}
        </Typography>

        {selectedLesson.lesson.description && (
          <Typography color="text.secondary">{selectedLesson.lesson.description}</Typography>
        )}

        <Card>
          <CardContent>
            {videoSrc ? (
              <video
                ref={videoRef}
                src={videoSrc}
                controls
                style={{ width: "100%", borderRadius: 8, background: "#000" }}
                onTimeUpdate={onVideoTimeUpdate}
              />
            ) : (
              <Alert severity="warning">No video available</Alert>
            )}

            <Stack gap={1} mt={2}>
              <Stack direction="row" justifyContent="space-between">
                <Typography variant="caption">Watch Progress</Typography>
                <Typography variant="caption" fontWeight={700} sx={{ color: SECONDARY }}>
                  {Math.round(watchProgress)}%
                </Typography>
              </Stack>
              <LinearProgress
                variant="determinate"
                value={Math.min(100, watchProgress)}
                sx={{
                  height: 10,
                  borderRadius: 1,
                  "& .MuiLinearProgress-bar": { bgcolor: SECONDARY },
                }}
              />
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    );
  }

  // Quiz View
  if (selectedQuiz) {
    const currentQuiz = selectedQuiz.quizzes[quizStep];

    // Safety check - if no quiz data, show error
    if (!currentQuiz || !selectedQuiz.quizzes || selectedQuiz.quizzes.length === 0) {
      return (
        <Stack gap={2} maxWidth={900} mx="auto">
          <Button variant="text" onClick={() => setSelectedQuiz(null)} sx={{ color: PRIMARY }}>
            ← Back to Course
          </Button>
          <Alert severity="error">
            No quiz questions found for this module. Please contact the administrator.
          </Alert>
        </Stack>
      );
    }

    return (
      <Stack gap={2} maxWidth={900} mx="auto">
        <Button variant="text" onClick={() => setSelectedQuiz(null)} sx={{ color: PRIMARY }}>
          ← Back to Course
        </Button>

        <Typography variant="h5" fontWeight={800} sx={{ color: PRIMARY }}>
          {selectedQuiz.title} - Quiz
        </Typography>

        <Card>
          <CardContent>
            <Typography variant="body2" color="text.secondary" mb={2}>
              Question {quizStep + 1} of {selectedQuiz.quizzes.length}
            </Typography>

            <Typography fontWeight={600} mb={2}>
              {currentQuiz.question}
            </Typography>

            <Stack gap={1}>
              {currentQuiz.options && currentQuiz.options.map((opt, i) => (
                <Button
                  key={i}
                  variant={quizAnswers[quizStep] === i ? "contained" : "outlined"}
                  onClick={() => {
                    const next = [...quizAnswers];
                    next[quizStep] = i;
                    setQuizAnswers(next);
                  }}
                  sx={
                    quizAnswers[quizStep] === i
                      ? { bgcolor: PRIMARY }
                      : { borderColor: PRIMARY, color: PRIMARY }
                  }
                >
                  {opt}
                </Button>
              ))}
            </Stack>

            <Stack direction="row" justifyContent="space-between" mt={3}>
              <Button disabled={quizStep === 0} onClick={() => setQuizStep((s) => s - 1)}>
                Back
              </Button>
              {quizStep + 1 < selectedQuiz.quizzes.length ? (
                <Button
                  variant="contained"
                  disabled={quizAnswers[quizStep] === undefined}
                  onClick={() => setQuizStep((s) => s + 1)}
                  sx={{ bgcolor: PRIMARY }}
                >
                  Next
                </Button>
              ) : (
                <Button
                  variant="contained"
                  disabled={quizAnswers.length < selectedQuiz.quizzes.length || quizSubmitted}
                  onClick={submitQuiz}
                  sx={{ bgcolor: SECONDARY, color: PRIMARY }}
                >
                  Submit
                </Button>
              )}
            </Stack>
          </CardContent>
        </Card>
      </Stack>
    );
  }

  // Course Overview
  return (
    <Stack gap={3} maxWidth={1200} mx="auto">
      <Button variant="text" onClick={() => navigate("/training-courses")} sx={{ color: PRIMARY, alignSelf: "flex-start" }}>
        ← Back to Courses
      </Button>

      <Box>
        <Typography variant="h4" fontWeight={800} sx={{ color: PRIMARY }}>
          {course.title}
        </Typography>
        <Typography color="text.secondary" mt={1}>
          {course.description}
        </Typography>
        <Stack direction="row" gap={1} mt={2} flexWrap="wrap">
          {course.category && <Chip label={course.category} />}
          {course.standard && <Chip label={course.standard} />}
          {course.level && <Chip label={course.level} variant="outlined" />}
          <Chip
            label={course.enrollment.status}
            color={
              course.enrollment.status === "completed"
                ? "success"
                : course.enrollment.status === "in-progress"
                ? "warning"
                : "default"
            }
          />
        </Stack>
      </Box>

      {course.enrollment.status === "completed" && course.enrollment.certificateId && (
        <Alert severity="success">
          Course completed! Certificate ID: {course.enrollment.certificateId}
        </Alert>
      )}

      <Typography variant="h6" fontWeight={700}>
        Modules
      </Typography>

      {course.modules.map((module, idx) => {
        const allLessonsComplete = canTakeQuiz(module);
        const isCompleted = module.progress.status === "completed";

        return (
          <Accordion key={module.id}>
            <AccordionSummary expandIcon={<ExpandMore />}>
              <Stack direction="row" alignItems="center" gap={2} flex={1}>
                {isCompleted ? (
                  <CheckCircle sx={{ color: SECONDARY }} />
                ) : (
                  <Typography fontWeight={700} sx={{ color: PRIMARY }}>
                    {idx + 1}
                  </Typography>
                )}
                <Box flex={1}>
                  <Typography fontWeight={700}>{module.title}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {module.lessons.length} lessons · {module.quizzes.length} questions
                  </Typography>
                </Box>
                {module.progress.quizScore !== undefined && (
                  <Chip label={`${module.progress.quizScore}%`} size="small" />
                )}
              </Stack>
            </AccordionSummary>
            <AccordionDetails>
              <Stack gap={2}>
                <Typography variant="body2" color="text.secondary">
                  {module.description}
                </Typography>

                <Typography variant="subtitle2" fontWeight={700}>
                  Lessons
                </Typography>
                {module.lessons.map((lesson) => (
                  <Card key={lesson.id} variant="outlined">
                    <CardContent>
                      <Stack direction="row" alignItems="center" gap={2}>
                        {lesson.progress.completed ? (
                          <CheckCircle sx={{ color: SECONDARY }} />
                        ) : (
                          <PlayCircleOutline sx={{ color: PRIMARY }} />
                        )}
                        <Box flex={1}>
                          <Typography fontWeight={600}>{lesson.title}</Typography>
                          <Typography variant="caption" color="text.secondary">
                            {lesson.duration} min · {Math.round(lesson.progress.watchProgressPercent)}% watched
                          </Typography>
                        </Box>
                        <Button
                          variant="outlined"
                          onClick={() => setSelectedLesson({ moduleId: module.id, lesson })}
                        >
                          {lesson.progress.completed ? "Review" : "Watch"}
                        </Button>
                      </Stack>
                    </CardContent>
                  </Card>
                ))}

                {module.quizzes.length > 0 && (
                  <>
                    <Typography variant="subtitle2" fontWeight={700} mt={2}>
                      Quiz
                    </Typography>
                    <Card variant="outlined">
                      <CardContent>
                        <Stack direction="row" alignItems="center" gap={2}>
                          {isCompleted ? (
                            <CheckCircle sx={{ color: SECONDARY }} />
                          ) : allLessonsComplete ? (
                            <Quiz sx={{ color: PRIMARY }} />
                          ) : (
                            <Lock sx={{ color: "text.disabled" }} />
                          )}
                          <Box flex={1}>
                            <Typography fontWeight={600}>
                              Module Quiz ({module.quizzes.length} questions)
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                              {allLessonsComplete
                                ? "Ready to take"
                                : "Complete all lessons to unlock"}
                            </Typography>
                          </Box>
                          <Button
                            variant="contained"
                            disabled={!allLessonsComplete || isCompleted}
                            onClick={() => {
                              setSelectedQuiz(module);
                              setQuizAnswers([]);
                              setQuizStep(0);
                            }}
                            sx={{ bgcolor: SECONDARY, color: PRIMARY }}
                          >
                            {isCompleted ? "Completed" : "Take Quiz"}
                          </Button>
                        </Stack>
                      </CardContent>
                    </Card>
                  </>
                )}
              </Stack>
            </AccordionDetails>
          </Accordion>
        );
      })}
    </Stack>
  );
};

export default CourseDetail;
