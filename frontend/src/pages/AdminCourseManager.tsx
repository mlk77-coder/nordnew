import { useEffect, useState } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Typography,
  Stack,
  IconButton,
  Chip,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Divider,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Alert,
} from "@mui/material";
import {
  Add,
  Delete,
  ExpandMore,
  Upload,
} from "@mui/icons-material";
import { API_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";
import { useAlert } from "../context/AlertContext";

const PRIMARY = "#172E4E";
const SECONDARY = "#36D399";

interface Quiz {
  question: string;
  options: string[];
  correctAnswer: number;
  explanation?: string;
  order: number;
}

interface Lesson {
  id?: number;
  title: string;
  description: string;
  duration: number;
  watchUnlockPercent: number;
  order: number;
  videoFileName?: string;
}

interface Module {
  id?: number;
  title: string;
  description: string;
  order: number;
  lessons: Lesson[];
  quizzes: Quiz[];
}

interface Course {
  id: number;
  title: string;
  description: string;
  category: string;
  standard: string;
  level: string;
  estimatedDuration: number;
  TrainingModules?: Module[];
}

const AdminCourseManager = () => {
  const { token } = useToken();
  const { showAlert } = useAlert();
  const [courses, setCourses] = useState<Course[]>([]);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [moduleDialogOpen, setModuleDialogOpen] = useState(false);
  const [editingModule, setEditingModule] = useState<Module | null>(null);
  const [selectedCourseId, setSelectedCourseId] = useState<number | null>(null);

  // Course form state
  const [courseForm, setCourseForm] = useState({
    title: "",
    description: "",
    category: "",
    standard: "",
    level: "foundation" as "foundation" | "intermediate" | "advanced",
    estimatedDuration: 0,
    order: 0,
  });

  // Module form state
  const [moduleForm, setModuleForm] = useState<Module>({
    title: "",
    description: "",
    order: 0,
    lessons: [],
    quizzes: [],
  });

  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/training-courses/admin/courses`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (res.ok) {
        const data = await res.json();
        setCourses(data);
      }
    } catch (err) {
      showAlert("Failed to load courses", "error");
    }
  };

  const createCourse = async () => {
    if (!courseForm.title) {
      showAlert("Title is required", "error");
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/training-courses/admin/course`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...courseForm,
          modules: [], // Empty course, modules added later
        }),
      });

      if (res.ok) {
        showAlert("Course created successfully", "success");
        setDialogOpen(false);
        resetCourseForm();
        loadCourses();
      } else {
        const error = await res.json();
        showAlert(error.message || "Failed to create course", "error");
      }
    } catch (err) {
      showAlert("Network error", "error");
    }
  };

  const deleteCourse = async (id: number) => {
    if (!confirm("Delete this course and all its modules?")) return;

    try {
      const res = await fetch(`${API_BASE_URL}/training-courses/admin/course/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        showAlert("Course deleted", "success");
        loadCourses();
      } else {
        showAlert("Failed to delete course", "error");
      }
    } catch (err) {
      showAlert("Network error", "error");
    }
  };

  const openModuleDialog = (courseId: number, module?: Module) => {
    setSelectedCourseId(courseId);
    if (module) {
      setEditingModule(module);
      setModuleForm(module);
    } else {
      setEditingModule(null);
      setModuleForm({
        title: "",
        description: "",
        order: 0,
        lessons: [],
        quizzes: [],
      });
    }
    setModuleDialogOpen(true);
  };

  const addLesson = () => {
    setModuleForm({
      ...moduleForm,
      lessons: [
        ...moduleForm.lessons,
        {
          title: "",
          description: "",
          duration: 5,
          watchUnlockPercent: 80,
          order: moduleForm.lessons.length,
        },
      ],
    });
  };

  const updateLesson = (index: number, field: string, value: any) => {
    const lessons = [...moduleForm.lessons];
    lessons[index] = { ...lessons[index], [field]: value };
    setModuleForm({ ...moduleForm, lessons });
  };

  const removeLesson = (index: number) => {
    setModuleForm({
      ...moduleForm,
      lessons: moduleForm.lessons.filter((_, i) => i !== index),
    });
  };

  const addQuiz = () => {
    setModuleForm({
      ...moduleForm,
      quizzes: [
        ...moduleForm.quizzes,
        {
          question: "",
          options: ["", "", "", ""],
          correctAnswer: 0,
          explanation: "",
          order: moduleForm.quizzes.length,
        },
      ],
    });
  };

  const updateQuiz = (index: number, field: string, value: any) => {
    const quizzes = [...moduleForm.quizzes];
    quizzes[index] = { ...quizzes[index], [field]: value };
    setModuleForm({ ...moduleForm, quizzes });
  };

  const updateQuizOption = (quizIndex: number, optionIndex: number, value: string) => {
    const quizzes = [...moduleForm.quizzes];
    const options = [...quizzes[quizIndex].options];
    options[optionIndex] = value;
    quizzes[quizIndex] = { ...quizzes[quizIndex], options };
    setModuleForm({ ...moduleForm, quizzes });
  };

  const removeQuiz = (index: number) => {
    setModuleForm({
      ...moduleForm,
      quizzes: moduleForm.quizzes.filter((_, i) => i !== index),
    });
  };

  const saveModule = async () => {
    if (!moduleForm.title) {
      showAlert("Module title is required", "error");
      return;
    }

    if (!selectedCourseId) return;

    try {
      const res = await fetch(
        `${API_BASE_URL}/training-courses/admin/course/${selectedCourseId}/module`,
        {
          method: "POST",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify(moduleForm),
        }
      );

      if (res.ok) {
        showAlert("Module added successfully", "success");
        setModuleDialogOpen(false);
        setModuleForm({
          title: "",
          description: "",
          order: 0,
          lessons: [],
          quizzes: [],
        });
        loadCourses();
      } else {
        const error = await res.json();
        showAlert(error.message || "Failed to add module", "error");
      }
    } catch (err) {
      showAlert("Network error", "error");
    }
  };

  const uploadVideo = async (courseId: number, moduleId: number, lessonId: number, file: File) => {
    const formData = new FormData();
    formData.append("video", file);

    try {
      const res = await fetch(
        `${API_BASE_URL}/training-courses/admin/course/${courseId}/module/${moduleId}/lesson/${lessonId}/upload`,
        {
          method: "POST",
          headers: { Authorization: `Bearer ${token}` },
          body: formData,
        }
      );

      if (res.ok) {
        showAlert("Video uploaded successfully", "success");
        loadCourses();
      } else {
        showAlert("Failed to upload video", "error");
      }
    } catch (err) {
      showAlert("Network error", "error");
    }
  };

  const resetCourseForm = () => {
    setCourseForm({
      title: "",
      description: "",
      category: "",
      standard: "",
      level: "foundation",
      estimatedDuration: 0,
      order: 0,
    });
  };

  return (
    <Stack gap={3}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Typography variant="h4" fontWeight={800} sx={{ color: PRIMARY }}>
          Course Management
        </Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={() => {
            resetCourseForm();
            setDialogOpen(true);
          }}
          sx={{ bgcolor: SECONDARY, color: PRIMARY }}
        >
          Create Course
        </Button>
      </Box>

      <Alert severity="info">
        <strong>Note:</strong> To add modules to existing courses, you currently need to use the API directly.
        Use POST /api/training-courses/admin/course with the complete course structure including all modules.
      </Alert>

      {courses.length === 0 ? (
        <Card>
          <CardContent>
            <Typography color="text.secondary">No courses yet. Create your first course!</Typography>
          </CardContent>
        </Card>
      ) : (
        courses.map((course) => (
          <Card key={course.id} variant="outlined">
            <CardContent>
              <Stack direction="row" justifyContent="space-between" alignItems="start">
                <Box flex={1}>
                  <Typography variant="h6" fontWeight={700}>
                    {course.title}
                  </Typography>
                  <Typography variant="body2" color="text.secondary" mb={1}>
                    {course.description}
                  </Typography>
                  <Stack direction="row" gap={1} flexWrap="wrap">
                    {course.category && <Chip size="small" label={course.category} />}
                    {course.standard && <Chip size="small" label={course.standard} />}
                    <Chip size="small" label={course.level} variant="outlined" />
                    <Chip
                      size="small"
                      label={`${course.TrainingModules?.length || 0} modules`}
                      variant="outlined"
                    />
                  </Stack>
                </Box>
                <Stack direction="row" gap={1}>
                  <IconButton color="error" onClick={() => deleteCourse(course.id)}>
                    <Delete />
                  </IconButton>
                </Stack>
              </Stack>

              {course.TrainingModules && course.TrainingModules.length > 0 ? (
                <Box mt={2}>
                  <Stack direction="row" justifyContent="space-between" alignItems="center" mb={1}>
                    <Typography variant="subtitle2" fontWeight={700}>
                      Modules
                    </Typography>
                    <Button
                      size="small"
                      startIcon={<Add />}
                      onClick={() => openModuleDialog(course.id)}
                      sx={{ color: SECONDARY }}
                    >
                      Add Module
                    </Button>
                  </Stack>
                  {course.TrainingModules.map((module: any) => (
                    <Accordion key={module.id}>
                      <AccordionSummary expandIcon={<ExpandMore />}>
                        <Typography fontWeight={600}>{module.title}</Typography>
                      </AccordionSummary>
                      <AccordionDetails>
                        <Stack gap={2}>
                          <Typography variant="body2" color="text.secondary">
                            {module.description}
                          </Typography>

                          {module.TrainingLessons && module.TrainingLessons.length > 0 && (
                            <>
                              <Typography variant="subtitle2" fontWeight={700}>
                                Lessons ({module.TrainingLessons.length})
                              </Typography>
                              {module.TrainingLessons.map((lesson: any) => (
                                <Card key={lesson.id} variant="outlined">
                                  <CardContent>
                                    <Stack direction="row" justifyContent="space-between" alignItems="center">
                                      <Box>
                                        <Typography fontWeight={600}>{lesson.title}</Typography>
                                        <Typography variant="caption" color="text.secondary">
                                          {lesson.duration} min · {lesson.videoFileName || "No video"}
                                        </Typography>
                                      </Box>
                                      <Button
                                        variant="outlined"
                                        component="label"
                                        startIcon={<Upload />}
                                        size="small"
                                      >
                                        Upload Video
                                        <input
                                          type="file"
                                          hidden
                                          accept="video/mp4,video/webm"
                                          onChange={(e) => {
                                            const file = e.target.files?.[0];
                                            if (file) {
                                              uploadVideo(course.id, module.id, lesson.id, file);
                                            }
                                          }}
                                        />
                                      </Button>
                                    </Stack>
                                  </CardContent>
                                </Card>
                              ))}
                            </>
                          )}

                          {module.TrainingQuizzes && module.TrainingQuizzes.length > 0 && (
                            <>
                              <Typography variant="subtitle2" fontWeight={700}>
                                Quiz Questions ({module.TrainingQuizzes.length})
                              </Typography>
                              <Typography variant="caption" color="text.secondary">
                                Questions are configured and ready
                              </Typography>
                            </>
                          )}
                        </Stack>
                      </AccordionDetails>
                    </Accordion>
                  ))}
                </Box>
              ) : (
                <Box mt={2}>
                  <Alert severity="info" action={
                    <Button
                      size="small"
                      startIcon={<Add />}
                      onClick={() => openModuleDialog(course.id)}
                      sx={{ color: SECONDARY }}
                    >
                      Add Module
                    </Button>
                  }>
                    No modules yet. Add your first module to this course.
                  </Alert>
                </Box>
              )}
            </CardContent>
          </Card>
        ))
      )}

      {/* Create Course Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>Create New Course</DialogTitle>
        <DialogContent>
          <Stack gap={2} mt={1}>
            <TextField
              label="Course Title"
              value={courseForm.title}
              onChange={(e) => setCourseForm({ ...courseForm, title: e.target.value })}
              required
              fullWidth
            />
            <TextField
              label="Description"
              value={courseForm.description}
              onChange={(e) => setCourseForm({ ...courseForm, description: e.target.value })}
              multiline
              rows={3}
              fullWidth
            />
            <TextField
              label="Category"
              value={courseForm.category}
              onChange={(e) => setCourseForm({ ...courseForm, category: e.target.value })}
              placeholder="e.g., Construction Safety"
              fullWidth
            />
            <TextField
              label="Standard"
              value={courseForm.standard}
              onChange={(e) => setCourseForm({ ...courseForm, standard: e.target.value })}
              placeholder="e.g., OSHA 1926 Subpart P"
              fullWidth
            />
            <FormControl fullWidth>
              <InputLabel>Level</InputLabel>
              <Select
                value={courseForm.level}
                onChange={(e) =>
                  setCourseForm({
                    ...courseForm,
                    level: e.target.value as "foundation" | "intermediate" | "advanced",
                  })
                }
                label="Level"
              >
                <MenuItem value="foundation">Foundation</MenuItem>
                <MenuItem value="intermediate">Intermediate</MenuItem>
                <MenuItem value="advanced">Advanced</MenuItem>
              </Select>
            </FormControl>
            <TextField
              label="Estimated Duration (minutes)"
              type="number"
              value={courseForm.estimatedDuration}
              onChange={(e) =>
                setCourseForm({ ...courseForm, estimatedDuration: parseInt(e.target.value) || 0 })
              }
              fullWidth
            />
            <Alert severity="info">
              After creating the course, you can add modules using the "Add Module" button.
            </Alert>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={createCourse} sx={{ bgcolor: PRIMARY }}>
            Create
          </Button>
        </DialogActions>
      </Dialog>

      {/* Add/Edit Module Dialog */}
      <Dialog
        open={moduleDialogOpen}
        onClose={() => setModuleDialogOpen(false)}
        maxWidth="md"
        fullWidth
      >
        <DialogTitle>{editingModule ? "Edit Module" : "Add Module"}</DialogTitle>
        <DialogContent>
          <Stack gap={2} mt={1}>
            <TextField
              label="Module Title"
              value={moduleForm.title}
              onChange={(e) => setModuleForm({ ...moduleForm, title: e.target.value })}
              required
              fullWidth
            />
            <TextField
              label="Description"
              value={moduleForm.description}
              onChange={(e) => setModuleForm({ ...moduleForm, description: e.target.value })}
              multiline
              rows={2}
              fullWidth
            />
            <TextField
              label="Order"
              type="number"
              value={moduleForm.order}
              onChange={(e) => setModuleForm({ ...moduleForm, order: parseInt(e.target.value) || 0 })}
              fullWidth
            />

            <Divider />

            <Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="subtitle1" fontWeight={700}>
                  Lessons
                </Typography>
                <Button startIcon={<Add />} onClick={addLesson} size="small">
                  Add Lesson
                </Button>
              </Stack>

              {moduleForm.lessons.map((lesson, index) => (
                <Card key={index} variant="outlined" sx={{ mb: 2, p: 2 }}>
                  <Stack gap={2}>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="subtitle2">Lesson {index + 1}</Typography>
                      <IconButton size="small" color="error" onClick={() => removeLesson(index)}>
                        <Delete />
                      </IconButton>
                    </Stack>
                    <TextField
                      label="Lesson Title"
                      value={lesson.title}
                      onChange={(e) => updateLesson(index, "title", e.target.value)}
                      fullWidth
                      size="small"
                    />
                    <TextField
                      label="Description"
                      value={lesson.description}
                      onChange={(e) => updateLesson(index, "description", e.target.value)}
                      fullWidth
                      size="small"
                    />
                    <Stack direction="row" gap={2}>
                      <TextField
                        label="Duration (min)"
                        type="number"
                        value={lesson.duration}
                        onChange={(e) => updateLesson(index, "duration", parseInt(e.target.value) || 5)}
                        size="small"
                      />
                      <TextField
                        label="Watch % to unlock quiz"
                        type="number"
                        value={lesson.watchUnlockPercent}
                        onChange={(e) =>
                          updateLesson(index, "watchUnlockPercent", parseInt(e.target.value) || 80)
                        }
                        size="small"
                      />
                    </Stack>
                  </Stack>
                </Card>
              ))}
            </Box>

            <Divider />

            <Box>
              <Stack direction="row" justifyContent="space-between" alignItems="center" mb={2}>
                <Typography variant="subtitle1" fontWeight={700}>
                  Quiz Questions
                </Typography>
                <Button startIcon={<Add />} onClick={addQuiz} size="small">
                  Add Question
                </Button>
              </Stack>

              {moduleForm.quizzes.map((quiz, index) => (
                <Card key={index} variant="outlined" sx={{ mb: 2, p: 2 }}>
                  <Stack gap={2}>
                    <Stack direction="row" justifyContent="space-between">
                      <Typography variant="subtitle2">Question {index + 1}</Typography>
                      <IconButton size="small" color="error" onClick={() => removeQuiz(index)}>
                        <Delete />
                      </IconButton>
                    </Stack>
                    <TextField
                      label="Question"
                      value={quiz.question}
                      onChange={(e) => updateQuiz(index, "question", e.target.value)}
                      fullWidth
                      size="small"
                    />
                    {quiz.options.map((option, optIndex) => (
                      <Stack key={optIndex} direction="row" gap={1} alignItems="center">
                        <TextField
                          label={`Option ${optIndex + 1}`}
                          value={option}
                          onChange={(e) => updateQuizOption(index, optIndex, e.target.value)}
                          fullWidth
                          size="small"
                        />
                        <Button
                          variant={quiz.correctAnswer === optIndex ? "contained" : "outlined"}
                          onClick={() => updateQuiz(index, "correctAnswer", optIndex)}
                          size="small"
                          color={quiz.correctAnswer === optIndex ? "success" : "primary"}
                        >
                          {quiz.correctAnswer === optIndex ? "Correct" : "Mark"}
                        </Button>
                      </Stack>
                    ))}
                    <TextField
                      label="Explanation (optional)"
                      value={quiz.explanation}
                      onChange={(e) => updateQuiz(index, "explanation", e.target.value)}
                      fullWidth
                      size="small"
                      multiline
                      rows={2}
                    />
                  </Stack>
                </Card>
              ))}
            </Box>
          </Stack>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setModuleDialogOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={saveModule} sx={{ bgcolor: PRIMARY }}>
            Save Module
          </Button>
        </DialogActions>
      </Dialog>
    </Stack>
  );
};

export default AdminCourseManager;
