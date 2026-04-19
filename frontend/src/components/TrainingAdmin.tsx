import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  TextField,
  Typography,
  Select,
  MenuItem,
  FormControl,
  InputLabel,
  Alert,
  List,
  IconButton,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Chip,
} from "@mui/material";
import { Add, Delete, Edit } from "@mui/icons-material";
import { API_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";
import { useAlert } from "../context/AlertContext";

interface Quiz {
  question: string;
  options: string[];
  answer: number;
}

interface Course {
  id?: number;
  title: string;
  description: string;
  category: string;
  order: number;
  youtubeId?: string;
  quizzes: Quiz[];
}

const TrainingAdmin = () => {
  const { token } = useToken();
  const { showAlert } = useAlert();
  const [courses, setCourses] = useState<Course[]>([]);
  const [loading, setLoading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingCourse, setEditingCourse] = useState<Course | null>(null);
  const [formData, setFormData] = useState<Course>({
    title: "",
    description: "",
    category: "general",
    order: 1,
    youtubeId: "",
    quizzes: [],
  });

  const categories = [
    { value: "general", label: "General" },
    { value: "fire", label: "Fire Safety" },
    { value: "electrical", label: "Electrical Safety" },
    { value: "confined-space", label: "Confined Space" },
    { value: "height", label: "Working at Height" },
    { value: "chemical", label: "Chemical Safety" },
  ];

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/training/admin/all`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setCourses(data);
      }
    } catch (error) {
      console.error("Error fetching courses:", error);
    }
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const url = editingCourse
        ? `${API_BASE_URL}/training/admin/video/${editingCourse.id}`
        : `${API_BASE_URL}/training/admin/video`;
      
      const method = editingCourse ? "PATCH" : "POST";
      
      const response = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });

      if (response.ok) {
        showAlert(
          editingCourse ? "Course updated successfully!" : "Course created successfully!",
          "success"
        );
        setDialogOpen(false);
        setEditingCourse(null);
        resetForm();
        fetchCourses();
      } else {
        const error = await response.json();
        showAlert(error.message || "Failed to save course", "error");
      }
    } catch (error) {
      showAlert("Error saving course", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: number) => {
    if (!confirm("Are you sure you want to delete this course?")) return;
    
    try {
      const response = await fetch(`${API_BASE_URL}/training/admin/video/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (response.ok) {
        showAlert("Course deleted successfully!", "success");
        fetchCourses();
      } else {
        showAlert("Failed to delete course", "error");
      }
    } catch (error) {
      showAlert("Error deleting course", "error");
    }
  };

  const resetForm = () => {
    setFormData({
      title: "",
      description: "",
      category: "general",
      order: 1,
      youtubeId: "",
      quizzes: [],
    });
  };

  const addQuiz = () => {
    setFormData({
      ...formData,
      quizzes: [
        ...formData.quizzes,
        {
          question: "",
          options: ["", "", "", ""],
          answer: 0,
        },
      ],
    });
  };

  const updateQuiz = (index: number, field: string, value: any) => {
    const updatedQuizzes = [...formData.quizzes];
    updatedQuizzes[index] = { ...updatedQuizzes[index], [field]: value };
    setFormData({ ...formData, quizzes: updatedQuizzes });
  };

  const removeQuiz = (index: number) => {
    const updatedQuizzes = formData.quizzes.filter((_, i) => i !== index);
    setFormData({ ...formData, quizzes: updatedQuizzes });
  };

  const openEditDialog = (course: Course) => {
    setEditingCourse(course);
    setFormData({ ...course });
    setDialogOpen(true);
  };

  const openCreateDialog = () => {
    setEditingCourse(null);
    resetForm();
    setDialogOpen(true);
  };

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h4">Training Administration</Typography>
        <Button
          variant="contained"
          startIcon={<Add />}
          onClick={openCreateDialog}
          sx={{ bgcolor: "#36D399", "&:hover": { bgcolor: "#2ebd88" } }}
        >
          Add Course
        </Button>
      </Box>

      <Alert severity="info" sx={{ mb: 3 }}>
        Manage training courses and quizzes. Students need to watch 80% of the video and score 80% on the quiz to pass.
      </Alert>

      <List>
        {courses.map((course) => (
          <Card key={course.id} sx={{ mb: 2 }}>
            <CardContent>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                <Box sx={{ flex: 1 }}>
                  <Typography variant="h6">{course.title}</Typography>
                  <Typography color="text.secondary" sx={{ mb: 1 }}>
                    {course.description}
                  </Typography>
                  <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
                    <Chip label={course.category} size="small" />
                    <Chip label={`Order: ${course.order}`} size="small" variant="outlined" />
                    <Chip label={`${course.quizzes?.length || 0} Quiz Questions`} size="small" variant="outlined" />
                  </Box>
                  {course.youtubeId && (
                    <Typography variant="caption" color="text.secondary">
                      YouTube ID: {course.youtubeId}
                    </Typography>
                  )}
                </Box>
                <Box>
                  <IconButton onClick={() => openEditDialog(course)} color="primary">
                    <Edit />
                  </IconButton>
                  <IconButton onClick={() => handleDelete(course.id!)} color="error">
                    <Delete />
                  </IconButton>
                </Box>
              </Box>
            </CardContent>
          </Card>
        ))}
      </List>

      {/* Create/Edit Dialog */}
      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>
          {editingCourse ? "Edit Course" : "Create New Course"}
        </DialogTitle>
        <DialogContent>
          <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
            <TextField
              label="Course Title"
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              required
              fullWidth
            />
            
            <TextField
              label="Description"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              multiline
              rows={3}
              fullWidth
            />

            <Box sx={{ display: "flex", gap: 2 }}>
              <FormControl sx={{ minWidth: 200 }}>
                <InputLabel>Category</InputLabel>
                <Select
                  value={formData.category}
                  onChange={(e) => setFormData({ ...formData, category: e.target.value })}
                  label="Category"
                >
                  {categories.map((cat) => (
                    <MenuItem key={cat.value} value={cat.value}>
                      {cat.label}
                    </MenuItem>
                  ))}
                </Select>
              </FormControl>

              <TextField
                label="Order"
                type="number"
                value={formData.order}
                onChange={(e) => setFormData({ ...formData, order: parseInt(e.target.value) || 1 })}
                sx={{ width: 120 }}
              />
            </Box>

            <TextField
              label="YouTube Video ID (optional)"
              value={formData.youtubeId}
              onChange={(e) => setFormData({ ...formData, youtubeId: e.target.value })}
              placeholder="e.g., dQw4w9WgXcQ"
              fullWidth
            />

            <Box>
              <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                <Typography variant="h6">Quiz Questions</Typography>
                <Button onClick={addQuiz} startIcon={<Add />} size="small">
                  Add Question
                </Button>
              </Box>

              {formData.quizzes.map((quiz, index) => (
                <Card key={index} sx={{ mb: 2, p: 2 }}>
                  <Box sx={{ display: "flex", justifyContent: "space-between", mb: 2 }}>
                    <Typography variant="subtitle1">Question {index + 1}</Typography>
                    <IconButton onClick={() => removeQuiz(index)} size="small" color="error">
                      <Delete />
                    </IconButton>
                  </Box>
                  
                  <TextField
                    label="Question"
                    value={quiz.question}
                    onChange={(e) => updateQuiz(index, "question", e.target.value)}
                    fullWidth
                    sx={{ mb: 2 }}
                  />

                  {quiz.options.map((option, optIndex) => (
                    <Box key={optIndex} sx={{ display: "flex", alignItems: "center", mb: 1 }}>
                      <TextField
                        label={`Option ${optIndex + 1}`}
                        value={option}
                        onChange={(e) => {
                          const newOptions = [...quiz.options];
                          newOptions[optIndex] = e.target.value;
                          updateQuiz(index, "options", newOptions);
                        }}
                        fullWidth
                        sx={{ mr: 1 }}
                      />
                      <Button
                        variant={quiz.answer === optIndex ? "contained" : "outlined"}
                        onClick={() => updateQuiz(index, "answer", optIndex)}
                        size="small"
                        color={quiz.answer === optIndex ? "success" : "primary"}
                      >
                        {quiz.answer === optIndex ? "Correct" : "Mark Correct"}
                      </Button>
                    </Box>
                  ))}
                </Card>
              ))}
            </Box>
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button
            onClick={handleSubmit}
            variant="contained"
            disabled={loading || !formData.title}
          >
            {loading ? "Saving..." : editingCourse ? "Update" : "Create"}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default TrainingAdmin;