import { useState, useEffect } from "react";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  LinearProgress,
  Step,
  StepLabel,
  Stepper,
  TextField,
  Typography,
  Radio,
  RadioGroup,
  FormControlLabel,
  FormControl,
  FormLabel,
  CircularProgress,
  Alert,
  Autocomplete,
  MenuItem,
  Select,
  InputLabel,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  IconButton,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Checkbox,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from "@mui/material";
import {
  Add as AddIcon,
  Delete as DeleteIcon,
  Edit as EditIcon,
  ExpandMore as ExpandMoreIcon,
  Chat as ChatIcon,
  CheckCircle as CheckCircleIcon,
} from "@mui/icons-material";
import { useNavigate, useSearchParams } from "react-router-dom";
import { API_BASE_URL } from "../API_URL";
import { useAIFormAssist } from "../context/AIFormAssistContext";
import { useToken } from "../context/TokenContext";
import AIDescriptionAssistant from "../components/AIDescriptionAssistant";
import { useAlert } from "../context/AlertContext";
import { useTranslation } from "react-i18next";
import type {
  StudyType,
  ProcessType,
  HazopNode,
  HazidHazard,
  HazopFinding,
  // WizardState, // Commented out - not currently used
  ChatMessage,
  StudyContext,
} from "../types/hazop";

interface User {
  id: number;
  fullname: string;
  email: string;
}

const SmartHAZOP = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const projectIdFromUrl = searchParams.get("projectId");
  const preSelectedStudyType = searchParams.get("studyType") as StudyType | null;
  const { token, activeProject } = useToken();
  const { showAlert } = useAlert();
  const aiFormAssist = useAIFormAssist();
  
  // Use projectId from URL or fall back to active project
  // Ensure projectId is properly parsed as a number
  const getProjectId = (): string | null => {
    if (projectIdFromUrl) {
      // If from URL, use it directly
      return projectIdFromUrl;
    }
    if (activeProject?.id) {
      // If from active project, ensure it's a valid number string
      const id = String(activeProject.id);
      // Check if it contains invalid characters like &
      if (/^[0-9]+$/.test(id)) {
        return id;
      }
      console.error("❌ Invalid activeProject.id format:", id);
      return null;
    }
    return null;
  };
  
  const projectId = getProjectId();

  // Wizard state
  const [currentStep, setCurrentStep] = useState(0);
  const [studyType, setStudyType] = useState<StudyType | null>(preSelectedStudyType);
  const [processType, setProcessType] = useState<ProcessType | null>(null);
  
  // Form data
  const [title, setTitle] = useState("");
  const [facilityName, setFacilityName] = useState("");
  const [processDescription, setProcessDescription] = useState("");
  const [hazopAiFields, setHazopAiFields] = useState({
    deviation: "",
    causes: "",
    consequences: "",
    safeguards: "",
  });
  const [materials, setMaterials] = useState("");
  const [operatingPressure, setOperatingPressure] = useState("");
  const [operatingTemperature, setOperatingTemperature] = useState("");
  const [studyPhase, setStudyPhase] = useState("");
  const [projectPhase, setProjectPhase] = useState("");
  const [studyLeader, setStudyLeader] = useState("");
  const [studyDate, setStudyDate] = useState(new Date().toISOString().split("T")[0]);

  // Generated data
  const [generatedNodes, setGeneratedNodes] = useState<HazopNode[]>([]);
  const [generatedHazards, setGeneratedHazards] = useState<HazidHazard[]>([]);
  
  // Loading states
  const [generating, setGenerating] = useState(false);
  const [analyzing, setAnalyzing] = useState(false);
  const [saving, setSaving] = useState(false);
  const [analysisProgress, setAnalysisProgress] = useState({ current: 0, total: 0, currentNode: "" });
  
  // Chat state
  const [chatOpen, setChatOpen] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [chatMessage, setChatMessage] = useState("");
  const [chatLoading, setChatLoading] = useState(false);
  
  // Users for action assignment
  const [users, setUsers] = useState<User[]>([]);
  const [actionOwners, setActionOwners] = useState<{ [key: string]: number }>({});
  const [actionDueDates, setActionDueDates] = useState<{ [key: string]: string }>({});
  
  // Node editing
  const [editingNode, setEditingNode] = useState<HazopNode | null>(null);
  const [nodeDialogOpen, setNodeDialogOpen] = useState(false);

  const processTypes: { value: ProcessType; label: string }[] = [
    { value: "oil-gas", label: "Oil & Gas" },
    { value: "chemical", label: "Chemical" },
    { value: "mining", label: "Mining" },
    { value: "power", label: "Power" },
    { value: "pharma", label: "Pharmaceutical" },
    { value: "construction", label: "Construction" },
  ];

  const studyPhases = ["Design", "Operation", "Modification", "Revalidation"];
  const projectPhases = ["Concept", "Design", "Construction", "Operation", "Decommission"];

  // Fetch users for action assignment
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const res = await fetch(`${API_BASE_URL}/users`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (res.ok) {
          const data = await res.json();
          setUsers(data);
        }
      } catch (error) {
        console.error("Error fetching users:", error);
      }
    };
    fetchUsers();
  }, [token]);

  // Get step labels based on study type
  const getSteps = () => {
    if (!studyType) return ["Study Type"];
    if (studyType === "hazop") {
      return [
        "Study Type",
        "Facility Details",
        "Generate Nodes",
        "Analyze Nodes",
        "Review Findings",
        "Save Study",
      ];
    } else {
      return [
        "Study Type",
        "Facility Details",
        "Generate Hazards",
        "Review Hazards",
        "Save Study",
      ];
    }
  };

  const steps = getSteps();

  // Generate HAZOP nodes
  const handleGenerateNodes = async () => {
    setGenerating(true);
    try {
      const res = await fetch(`${API_BASE_URL}/hazop/ai/generate-nodes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          processDescription,
          materials,
          operatingPressure,
          operatingTemperature,
          processType,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setGeneratedNodes(data.nodes);
        showAlert("Nodes generated successfully", "success");
      } else {
        showAlert(data.message || "Failed to generate nodes", "error");
      }
    } catch (error) {
      showAlert("Error generating nodes", "error");
    } finally {
      setGenerating(false);
    }
  };

  // Analyze HAZOP nodes
  const handleAnalyzeNodes = async () => {
    setAnalyzing(true);
    const analyzedNodes: HazopNode[] = [];

    for (let i = 0; i < generatedNodes.length; i++) {
      const node = generatedNodes[i];
      setAnalysisProgress({
        current: i + 1,
        total: generatedNodes.length,
        currentNode: node.nodeNumber,
      });

      try {
        const res = await fetch(`${API_BASE_URL}/hazop/ai/analyze-node`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            node,
            processDescription,
            materials,
            operatingConditions: `Pressure: ${operatingPressure}, Temperature: ${operatingTemperature}`,
          }),
        });

        const data = await res.json();
        if (res.ok) {
          analyzedNodes.push({ ...node, findings: data.findings });
        } else {
          analyzedNodes.push({ ...node, findings: [] });
          showAlert(`Failed to analyze ${node.nodeNumber}`, "error");
        }
      } catch (error) {
        analyzedNodes.push({ ...node, findings: [] });
        showAlert(`Error analyzing ${node.nodeNumber}`, "error");
      }
    }

    setGeneratedNodes(analyzedNodes);
    setAnalyzing(false);
    showAlert("Analysis complete", "success");
    setCurrentStep(currentStep + 1);
  };

  // Generate HAZID hazards
  const handleGenerateHazards = async () => {
    setGenerating(true);
    try {
      const res = await fetch(`${API_BASE_URL}/hazop/ai/generate-hazards`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          facilityName,
          processDescription,
          materials,
          processType,
          projectPhase,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        setGeneratedHazards(data.hazards);
        showAlert("Hazards generated successfully", "success");
      } else {
        showAlert(data.message || "Failed to generate hazards", "error");
      }
    } catch (error) {
      showAlert("Error generating hazards", "error");
    } finally {
      setGenerating(false);
    }
  };

  // Save study
  const handleSaveStudy = async () => {
    // Validate projectId exists
    if (!projectId) {
      showAlert("No project selected. Please select a project first.", "error");
      return;
    }
    
    // Validate projectId is a valid number
    if (!/^[0-9]+$/.test(projectId)) {
      showAlert(`Invalid project ID: ${projectId}. Please refresh and try again.`, "error");
      console.error("❌ Invalid projectId format:", projectId);
      return;
    }
    
    // Debug: Log projectId to check its value
    console.log("🔍 ProjectId value:", projectId);
    console.log("🔍 ProjectId type:", typeof projectId);
    console.log("🔍 ProjectId from URL:", projectIdFromUrl);
    console.log("🔍 Active project:", activeProject);
    
    setSaving(true);
    try {
      // Prepare actions from accepted findings/hazards
      const actions: any[] = [];
      
      if (studyType === "hazop") {
        generatedNodes.forEach((node) => {
          node.findings.forEach((finding) => {
            if (finding.accepted) {
              finding.recommendations.forEach((rec) => {
                const key = `${finding.findingRef}-${rec}`;
                if (actionOwners[key] && actionDueDates[key]) {
                  actions.push({
                    findingRef: finding.findingRef,
                    description: rec,
                    nodeNumber: node.nodeNumber,
                    parameter: finding.parameter,
                    guideword: finding.guideword,
                    riskScore: finding.riskScore,
                    riskLevel: finding.riskLevel,
                    ownerId: actionOwners[key],
                    dueDate: actionDueDates[key],
                  });
                }
              });
            }
          });
        });
      } else {
        generatedHazards.forEach((hazard) => {
          if (hazard.accepted) {
            hazard.recommendations.forEach((rec) => {
              const key = `${hazard.hazardRef}-${rec}`;
              if (actionOwners[key] && actionDueDates[key]) {
                actions.push({
                  findingRef: hazard.hazardRef,
                  description: rec,
                  category: hazard.category,
                  riskScore: hazard.riskScore,
                  riskLevel: hazard.riskLevel,
                  ownerId: actionOwners[key],
                  dueDate: actionDueDates[key],
                });
              }
            });
          }
        });
      }

      // Calculate statistics
      const totalFindings = studyType === "hazop"
        ? generatedNodes.reduce((sum, node) => sum + node.findings.filter(f => f.accepted).length, 0)
        : generatedHazards.filter(h => h.accepted).length;

      const studyData = {
        studyType,
        title,
        processType,
        facilityName,
        processDescription,
        materials,
        ...(studyType === "hazop" && {
          operatingPressure,
          operatingTemperature,
          studyPhase,
          nodes: generatedNodes,
          hazopAiFields,
        }),
        ...(studyType === "hazid" && {
          projectPhase,
          hazards: generatedHazards,
        }),
        studyLeader,
        studyDate,
        status: "draft",
        totalFindings,
        openActions: actions.length,
        closedActions: 0,
      };

      const res = await fetch(`${API_BASE_URL}/hazop/studies?projectId=${projectId}`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ studyData, actions }),
      });

      const data = await res.json();
      if (res.ok) {
        console.log("✅ Study saved successfully:", data);
        console.log("✅ Study ID:", data.study?.id);
        console.log("✅ Navigating to:", `/safety-tools/hazop/${data.study.id}`);
        showAlert("Study saved successfully", "success");
        navigate(`/safety-tools/hazop/${data.study.id}`);
      } else {
        showAlert(data.message || "Failed to save study", "error");
      }
    } catch (error) {
      showAlert("Error saving study", "error");
    } finally {
      setSaving(false);
    }
  };

  // Handle chat
  const handleSendChat = async () => {
    if (!chatMessage.trim()) return;

    const userMessage: ChatMessage = {
      role: "user",
      content: chatMessage,
      timestamp: new Date(),
    };

    setChatHistory([...chatHistory, userMessage]);
    setChatMessage("");
    setChatLoading(true);

    try {
      const studyContext: StudyContext = {
        studyType: studyType!,
        processType: processType!,
        facilityName,
        processDescription,
      };

      const res = await fetch(`${API_BASE_URL}/hazop/ai/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          message: chatMessage,
          studyContext,
          conversationHistory: chatHistory,
        }),
      });

      const data = await res.json();
      if (res.ok) {
        const assistantMessage: ChatMessage = {
          role: "assistant",
          content: data.message,
          timestamp: new Date(),
        };
        setChatHistory([...chatHistory, userMessage, assistantMessage]);
      } else {
        showAlert("Failed to get AI response", "error");
      }
    } catch (error) {
      showAlert("Error communicating with AI", "error");
    } finally {
      setChatLoading(false);
    }
  };

  // Navigation handlers
  const handleNext = () => {
    if (currentStep === 0 && (!studyType || !processType)) {
      showAlert("Please select study type and process type", "error");
      return;
    }
    if (currentStep === 1) {
      if (!title || !facilityName || !processDescription || !materials || !studyLeader) {
        showAlert("Please fill in all required fields", "error");
        return;
      }
      if (studyType === "hazop" && (!operatingPressure || !operatingTemperature || !studyPhase)) {
        showAlert("Please fill in all HAZOP-specific fields", "error");
        return;
      }
      if (studyType === "hazid" && !projectPhase) {
        showAlert("Please select project phase", "error");
        return;
      }
    }
    if (currentStep === 2 && studyType === "hazop" && generatedNodes.length === 0) {
      showAlert("Please generate nodes first", "error");
      return;
    }
    if (currentStep === 2 && studyType === "hazid" && generatedHazards.length === 0) {
      showAlert("Please generate hazards first", "error");
      return;
    }
    setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    setCurrentStep(currentStep - 1);
  };

  // Get risk level color
  const getRiskColor = (level: string) => {
    switch (level) {
      case "Low": return "success";
      case "Medium": return "warning";
      case "High": return "error";
      case "Critical": return "error";
      default: return "default";
    }
  };

  // Toggle finding acceptance
  const toggleFindingAcceptance = (nodeIndex: number, findingIndex: number) => {
    const newNodes = [...generatedNodes];
    newNodes[nodeIndex].findings[findingIndex].accepted = !newNodes[nodeIndex].findings[findingIndex].accepted;
    setGeneratedNodes(newNodes);
  };

  // Toggle hazard acceptance
  const toggleHazardAcceptance = (hazardIndex: number) => {
    const newHazards = [...generatedHazards];
    newHazards[hazardIndex].accepted = !newHazards[hazardIndex].accepted;
    console.log(`🔄 Toggled hazard ${hazardIndex}:`, newHazards[hazardIndex].hazardRef, "accepted:", newHazards[hazardIndex].accepted);
    setGeneratedHazards(newHazards);
  };

  // Add/Edit node
  const handleSaveNode = (node: HazopNode) => {
    if (editingNode) {
      const index = generatedNodes.findIndex(n => n.nodeNumber === editingNode.nodeNumber);
      const newNodes = [...generatedNodes];
      newNodes[index] = node;
      setGeneratedNodes(newNodes);
    } else {
      setGeneratedNodes([...generatedNodes, node]);
    }
    setNodeDialogOpen(false);
    setEditingNode(null);
  };

  // Delete node
  const handleDeleteNode = (nodeNumber: string) => {
    if (window.confirm(`Delete node ${nodeNumber}?`)) {
      setGeneratedNodes(generatedNodes.filter(n => n.nodeNumber !== nodeNumber));
    }
  };

  // Render step content
  const renderStepContent = () => {
    switch (currentStep) {
      case 0:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Select Study Type and Process Type
            </Typography>
            <FormControl component="fieldset" sx={{ mt: 2, mb: 3 }}>
              <FormLabel component="legend">Study Type</FormLabel>
              <RadioGroup
                value={studyType || ""}
                onChange={(e) => setStudyType(e.target.value as StudyType)}
              >
                <FormControlLabel value="hazop" control={<Radio />} label="HAZOP (Hazard and Operability Study)" />
                <FormControlLabel value="hazid" control={<Radio />} label="HAZID (Hazard Identification)" />
              </RadioGroup>
            </FormControl>

            <FormControl fullWidth sx={{ mt: 2 }}>
              <InputLabel>Process Type</InputLabel>
              <Select
                value={processType || ""}
                onChange={(e) => setProcessType(e.target.value as ProcessType)}
                label="Process Type"
              >
                {processTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    {type.label}
                  </MenuItem>
                ))}
              </Select>
            </FormControl>

            {studyType && (
              <Alert severity="info" sx={{ mt: 3 }}>
                {studyType === "hazop"
                  ? "HAZOP (IEC 61882): Detailed deviation analysis using guidewords for existing processes"
                  : "HAZID (ISO 45001): Early-stage hazard identification across 5 categories for new facilities"}
              </Alert>
            )}
          </Box>
        );

      case 1:
        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Facility Details
            </Typography>
            <Grid container spacing={2} sx={{ mt: 1 }}>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Study Title"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  label="Facility Name"
                  value={facilityName}
                  onChange={(e) => setFacilityName(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Autocomplete
                  options={users}
                  getOptionLabel={(user) => user.fullname}
                  value={users.find(u => u.fullname === studyLeader) || null}
                  onChange={(_e, value) => {
                    setStudyLeader(value ? value.fullname : "");
                  }}
                  renderInput={(params) => (
                    <TextField {...params} label="Study Leader" required />
                  )}
                />
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={4}
                  label="Process Description"
                  value={processDescription}
                  onChange={(e) => setProcessDescription(e.target.value)}
                  required
                />
              </Grid>
              <Grid item xs={12}>
                <AIDescriptionAssistant
                  description={processDescription}
                  moduleType="hazop"
                  onSuggestions={(fields) => {
                    setHazopAiFields({
                      deviation: fields.deviation || "",
                      causes: fields.causes || "",
                      consequences: fields.consequences || "",
                      safeguards: fields.safeguards || "",
                    });
                    const keys: string[] = [];
                    if (fields.deviation) keys.push("hazop_ai_deviation");
                    if (fields.causes) keys.push("hazop_ai_causes");
                    if (fields.consequences) keys.push("hazop_ai_consequences");
                    if (fields.safeguards) keys.push("hazop_ai_safeguards");
                    aiFormAssist?.notifySuggestionsApplied(keys);
                  }}
                />
              </Grid>
              <Grid item xs={12} md={6}>
                <Box position="relative">
                  {aiFormAssist?.showAiBadge("hazop_ai_deviation") && (
                    <Chip
                      label="✨ AI"
                      size="small"
                      sx={{
                        position: "absolute",
                        right: 12,
                        top: 4,
                        zIndex: 2,
                        height: 22,
                        fontSize: 11,
                        bgcolor: "rgba(54,211,153,0.35)",
                        color: "#172E4E",
                      }}
                    />
                  )}
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    label="Suggested deviation (AI)"
                    value={hazopAiFields.deviation}
                    onChange={(e) =>
                      setHazopAiFields((p) => ({
                        ...p,
                        deviation: e.target.value,
                      }))
                    }
                    sx={
                      aiFormAssist?.isFieldHighlighted("hazop_ai_deviation")
                        ? {
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: "#36D399",
                              borderWidth: 2,
                            },
                          }
                        : {}
                    }
                  />
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box position="relative">
                  {aiFormAssist?.showAiBadge("hazop_ai_causes") && (
                    <Chip
                      label="✨ AI"
                      size="small"
                      sx={{
                        position: "absolute",
                        right: 12,
                        top: 4,
                        zIndex: 2,
                        height: 22,
                        fontSize: 11,
                        bgcolor: "rgba(54,211,153,0.35)",
                        color: "#172E4E",
                      }}
                    />
                  )}
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    label="Suggested causes (AI)"
                    value={hazopAiFields.causes}
                    onChange={(e) =>
                      setHazopAiFields((p) => ({ ...p, causes: e.target.value }))
                    }
                    sx={
                      aiFormAssist?.isFieldHighlighted("hazop_ai_causes")
                        ? {
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: "#36D399",
                              borderWidth: 2,
                            },
                          }
                        : {}
                    }
                  />
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box position="relative">
                  {aiFormAssist?.showAiBadge("hazop_ai_consequences") && (
                    <Chip
                      label="✨ AI"
                      size="small"
                      sx={{
                        position: "absolute",
                        right: 12,
                        top: 4,
                        zIndex: 2,
                        height: 22,
                        fontSize: 11,
                        bgcolor: "rgba(54,211,153,0.35)",
                        color: "#172E4E",
                      }}
                    />
                  )}
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    label="Suggested consequences (AI)"
                    value={hazopAiFields.consequences}
                    onChange={(e) =>
                      setHazopAiFields((p) => ({
                        ...p,
                        consequences: e.target.value,
                      }))
                    }
                    sx={
                      aiFormAssist?.isFieldHighlighted("hazop_ai_consequences")
                        ? {
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: "#36D399",
                              borderWidth: 2,
                            },
                          }
                        : {}
                    }
                  />
                </Box>
              </Grid>
              <Grid item xs={12} md={6}>
                <Box position="relative">
                  {aiFormAssist?.showAiBadge("hazop_ai_safeguards") && (
                    <Chip
                      label="✨ AI"
                      size="small"
                      sx={{
                        position: "absolute",
                        right: 12,
                        top: 4,
                        zIndex: 2,
                        height: 22,
                        fontSize: 11,
                        bgcolor: "rgba(54,211,153,0.35)",
                        color: "#172E4E",
                      }}
                    />
                  )}
                  <TextField
                    fullWidth
                    multiline
                    minRows={2}
                    label="Suggested safeguards (AI)"
                    value={hazopAiFields.safeguards}
                    onChange={(e) =>
                      setHazopAiFields((p) => ({
                        ...p,
                        safeguards: e.target.value,
                      }))
                    }
                    sx={
                      aiFormAssist?.isFieldHighlighted("hazop_ai_safeguards")
                        ? {
                            "& .MuiOutlinedInput-notchedOutline": {
                              borderColor: "#36D399",
                              borderWidth: 2,
                            },
                          }
                        : {}
                    }
                  />
                </Box>
              </Grid>
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  multiline
                  rows={2}
                  label="Materials/Chemicals"
                  value={materials}
                  onChange={(e) => setMaterials(e.target.value)}
                  required
                />
              </Grid>

              {studyType === "hazop" && (
                <>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label="Operating Pressure"
                      value={operatingPressure}
                      onChange={(e) => setOperatingPressure(e.target.value)}
                      placeholder="e.g., 10 bar"
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <TextField
                      fullWidth
                      label="Operating Temperature"
                      value={operatingTemperature}
                      onChange={(e) => setOperatingTemperature(e.target.value)}
                      placeholder="e.g., 150°C"
                      required
                    />
                  </Grid>
                  <Grid item xs={12} md={4}>
                    <FormControl fullWidth required>
                      <InputLabel>Study Phase</InputLabel>
                      <Select
                        value={studyPhase}
                        onChange={(e) => setStudyPhase(e.target.value)}
                        label="Study Phase"
                      >
                        {studyPhases.map((phase) => (
                          <MenuItem key={phase} value={phase.toLowerCase()}>
                            {phase}
                          </MenuItem>
                        ))}
                      </Select>
                    </FormControl>
                  </Grid>
                </>
              )}

              {studyType === "hazid" && (
                <Grid item xs={12} md={6}>
                  <FormControl fullWidth required>
                    <InputLabel>Project Phase</InputLabel>
                    <Select
                      value={projectPhase}
                      onChange={(e) => setProjectPhase(e.target.value)}
                      label="Project Phase"
                    >
                      {projectPhases.map((phase) => (
                        <MenuItem key={phase} value={phase.toLowerCase()}>
                          {phase}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Grid>
              )}

              <Grid item xs={12} md={6}>
                <TextField
                  fullWidth
                  type="date"
                  label="Study Date"
                  value={studyDate}
                  onChange={(e) => setStudyDate(e.target.value)}
                  InputLabelProps={{ shrink: true }}
                  required
                />
              </Grid>
            </Grid>
          </Box>
        );

      case 2:
        if (studyType === "hazop") {
          return (
            <Box>
              <Typography variant="h6" gutterBottom>
                Generate HAZOP Nodes
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                AI will generate 4-7 logical process nodes based on your process description.
              </Typography>

              <Button
                variant="contained"
                onClick={handleGenerateNodes}
                disabled={generating || generatedNodes.length > 0}
                startIcon={generating ? <CircularProgress size={20} /> : null}
                sx={{ mb: 3 }}
              >
                {generating ? "Generating..." : "Generate Nodes"}
              </Button>

              {generatedNodes.length > 0 && (
                <>
                  <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
                    <Typography variant="subtitle1">
                      Generated Nodes ({generatedNodes.length})
                    </Typography>
                    <Button
                      startIcon={<AddIcon />}
                      onClick={() => {
                        setEditingNode(null);
                        setNodeDialogOpen(true);
                      }}
                    >
                      Add Node
                    </Button>
                  </Box>

                  <TableContainer component={Paper}>
                    <Table>
                      <TableHead>
                        <TableRow>
                          <TableCell>Node #</TableCell>
                          <TableCell>Description</TableCell>
                          <TableCell>Design Intent</TableCell>
                          <TableCell>Parameters</TableCell>
                          <TableCell>Actions</TableCell>
                        </TableRow>
                      </TableHead>
                      <TableBody>
                        {generatedNodes.map((node) => (
                          <TableRow key={node.nodeNumber}>
                            <TableCell>{node.nodeNumber}</TableCell>
                            <TableCell>{node.description}</TableCell>
                            <TableCell>{node.designIntent}</TableCell>
                            <TableCell>
                              {node.parameters.map((p, i) => (
                                <Chip key={i} label={p} size="small" sx={{ mr: 0.5, mb: 0.5 }} />
                              ))}
                            </TableCell>
                            <TableCell>
                              <IconButton
                                size="small"
                                onClick={() => {
                                  setEditingNode(node);
                                  setNodeDialogOpen(true);
                                }}
                              >
                                <EditIcon />
                              </IconButton>
                              <IconButton
                                size="small"
                                color="error"
                                onClick={() => handleDeleteNode(node.nodeNumber)}
                              >
                                <DeleteIcon />
                              </IconButton>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </TableContainer>
                </>
              )}
            </Box>
          );
        } else {
          return (
            <Box>
              <Typography variant="h6" gutterBottom>
                Generate HAZID Hazards
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                AI will generate hazards across 5 categories: Process, Structural, Human, Environment, External
              </Typography>

              <Button
                variant="contained"
                onClick={handleGenerateHazards}
                disabled={generating || generatedHazards.length > 0}
                startIcon={generating ? <CircularProgress size={20} /> : null}
                sx={{ mb: 3 }}
              >
                {generating ? "Generating..." : "Generate Hazards"}
              </Button>

              {generatedHazards.length > 0 && (
                <>
                  <Typography variant="subtitle1" sx={{ mb: 2 }}>
                    Generated Hazards ({generatedHazards.length})
                  </Typography>

                  {generatedHazards.map((hazard, index) => (
                    <Card key={hazard.hazardRef} sx={{ mb: 2 }}>
                      <CardContent>
                        <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="subtitle2" gutterBottom>
                              {hazard.hazardRef} - {hazard.category}
                            </Typography>
                            <Typography variant="body2" gutterBottom>
                              <strong>Description:</strong> {hazard.description}
                            </Typography>
                            <Typography variant="body2" gutterBottom>
                              <strong>Cause:</strong> {hazard.cause}
                            </Typography>
                            <Typography variant="body2" gutterBottom>
                              <strong>Consequence:</strong> {hazard.consequence}
                            </Typography>
                            <Box sx={{ mt: 1 }}>
                              <Chip
                                label={`Risk: ${hazard.riskLevel} (${hazard.riskScore})`}
                                color={getRiskColor(hazard.riskLevel) as any}
                                size="small"
                                sx={{ mr: 1 }}
                              />
                              <Chip
                                label={`Priority: ${hazard.priority}`}
                                size="small"
                              />
                            </Box>
                          </Box>
                          <Checkbox
                            checked={hazard.accepted}
                            onChange={() => toggleHazardAcceptance(index)}
                          />
                        </Box>
                      </CardContent>
                    </Card>
                  ))}
                </>
              )}
            </Box>
          );
        }

      case 3:
        if (studyType === "hazop") {
          return (
            <Box>
              <Typography variant="h6" gutterBottom>
                Analyze HAZOP Nodes
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                AI will analyze each node using IEC 61882 guidewords
              </Typography>

              {!analyzing && generatedNodes.every(n => n.findings && n.findings.length > 0) ? (
                <Alert severity="success" sx={{ mb: 2 }}>
                  Analysis complete! Proceed to review findings.
                </Alert>
              ) : (
                <Button
                  variant="contained"
                  onClick={handleAnalyzeNodes}
                  disabled={analyzing}
                  startIcon={analyzing ? <CircularProgress size={20} /> : null}
                  sx={{ mb: 3 }}
                >
                  {analyzing ? "Analyzing..." : "Analyze All Nodes"}
                </Button>
              )}

              {analyzing && (
                <Box sx={{ mb: 3 }}>
                  <Typography variant="body2" gutterBottom>
                    Analyzing {analysisProgress.currentNode} ({analysisProgress.current} of {analysisProgress.total})
                  </Typography>
                  <LinearProgress
                    variant="determinate"
                    value={(analysisProgress.current / analysisProgress.total) * 100}
                  />
                </Box>
              )}

              {generatedNodes.some(n => n.findings && n.findings.length > 0) && (
                <Box>
                  {generatedNodes.map((node, nodeIndex) => (
                    node.findings && node.findings.length > 0 && (
                      <Accordion key={node.nodeNumber} defaultExpanded={nodeIndex === 0}>
                        <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                          <Typography>
                            {node.nodeNumber}: {node.description} ({node.findings.length} findings)
                          </Typography>
                        </AccordionSummary>
                        <AccordionDetails>
                          {node.findings.map((finding) => (
                            <Card key={finding.findingRef} sx={{ mb: 2 }}>
                              <CardContent>
                                <Typography variant="subtitle2" gutterBottom>
                                  {finding.findingRef} - {finding.parameter} / {finding.guideword}
                                </Typography>
                                <Typography variant="body2" gutterBottom>
                                  <strong>Deviation:</strong> {finding.deviation}
                                </Typography>
                                <Typography variant="body2" gutterBottom>
                                  <strong>Causes:</strong> {finding.causes.join("; ")}
                                </Typography>
                                <Typography variant="body2" gutterBottom>
                                  <strong>Consequences:</strong> {finding.consequences.join("; ")}
                                </Typography>
                                <Typography variant="body2" gutterBottom>
                                  <strong>Safeguards:</strong> {finding.safeguards.join("; ")}
                                </Typography>
                                <Typography variant="body2" gutterBottom>
                                  <strong>Recommendations:</strong> {finding.recommendations.join("; ")}
                                </Typography>
                                <Box sx={{ mt: 1 }}>
                                  <Chip
                                    label={`Risk: ${finding.riskLevel} (${finding.riskScore})`}
                                    color={getRiskColor(finding.riskLevel) as any}
                                    size="small"
                                  />
                                </Box>
                              </CardContent>
                            </Card>
                          ))}
                        </AccordionDetails>
                      </Accordion>
                    )
                  ))}
                </Box>
              )}
            </Box>
          );
        } else {
          // HAZID - Review hazards with acceptance checkboxes
          const acceptedHazards = generatedHazards.filter(h => h.accepted);
          
          return (
            <Box>
              <Typography variant="h6" gutterBottom>
                Review and Accept Hazards
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Review all hazards and select which ones to accept. Actions will be created for accepted hazards.
              </Typography>

              {generatedHazards.map((hazard, index) => (
                <Card key={hazard.hazardRef} sx={{ mb: 2 }}>
                  <CardContent>
                    <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                      <Box sx={{ flex: 1 }}>
                        <Typography variant="subtitle2" gutterBottom>
                          {hazard.hazardRef} - {hazard.category}
                        </Typography>
                        <Typography variant="body2" gutterBottom>
                          <strong>Description:</strong> {hazard.description}
                        </Typography>
                        <Typography variant="body2" gutterBottom>
                          <strong>Cause:</strong> {hazard.cause}
                        </Typography>
                        <Typography variant="body2" gutterBottom>
                          <strong>Consequence:</strong> {hazard.consequence}
                        </Typography>
                        <Box sx={{ mt: 1 }}>
                          <Chip
                            label={`Risk: ${hazard.riskLevel} (${hazard.riskScore})`}
                            color={getRiskColor(hazard.riskLevel) as any}
                            size="small"
                            sx={{ mr: 1 }}
                          />
                          <Chip
                            label={`Priority: ${hazard.priority}`}
                            size="small"
                          />
                        </Box>
                      </Box>
                      <Checkbox
                        checked={hazard.accepted}
                        onChange={() => toggleHazardAcceptance(index)}
                      />
                    </Box>
                  </CardContent>
                </Card>
              ))}

              <Alert severity="info" sx={{ mt: 2 }}>
                {acceptedHazards.length} hazards accepted
              </Alert>
            </Box>
          );
        }

      case 4:
        if (studyType === "hazop") {
          // Review findings
          const acceptedFindings: { node: HazopNode; finding: HazopFinding }[] = [];
          generatedNodes.forEach(node => {
            node.findings.forEach(finding => {
              if (finding.accepted) {
                acceptedFindings.push({ node, finding });
              }
            });
          });

          return (
            <Box>
              <Typography variant="h6" gutterBottom>
                Review and Accept Findings
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>
                Review all findings and select which ones to accept. Actions will be created for accepted findings.
              </Typography>

              {generatedNodes.map((node, nodeIndex) => (
                <Accordion key={node.nodeNumber} defaultExpanded>
                  <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                    <Typography>
                      {node.nodeNumber}: {node.description}
                    </Typography>
                  </AccordionSummary>
                  <AccordionDetails>
                    {node.findings.map((finding, findingIndex) => (
                      <Card key={finding.findingRef} sx={{ mb: 2 }}>
                        <CardContent>
                          <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "start" }}>
                            <Box sx={{ flex: 1 }}>
                              <Typography variant="subtitle2" gutterBottom>
                                {finding.findingRef} - {finding.parameter} / {finding.guideword}
                              </Typography>
                              <Typography variant="body2" gutterBottom>
                                <strong>Deviation:</strong> {finding.deviation}
                              </Typography>
                              <Chip
                                label={`Risk: ${finding.riskLevel} (${finding.riskScore})`}
                                color={getRiskColor(finding.riskLevel) as any}
                                size="small"
                                sx={{ mt: 1 }}
                              />
                            </Box>
                            <Checkbox
                              checked={finding.accepted}
                              onChange={() => toggleFindingAcceptance(nodeIndex, findingIndex)}
                            />
                          </Box>
                        </CardContent>
                      </Card>
                    ))}
                  </AccordionDetails>
                </Accordion>
              ))}

              <Alert severity="info" sx={{ mt: 2 }}>
                {acceptedFindings.length} findings accepted
              </Alert>
            </Box>
          );
        } else {
          // HAZID - Step 4 is "Assign Actions"
          const recommendations: { ref: string; description: string; riskLevel: string }[] = [];
          
          console.log("🔍 Generated hazards:", generatedHazards);
          console.log("🔍 Accepted hazards:", generatedHazards.filter(h => h.accepted));
          
          generatedHazards.forEach(hazard => {
            console.log(`🔍 Hazard ${hazard.hazardRef} accepted:`, hazard.accepted, "recommendations:", hazard.recommendations);
            if (hazard.accepted) {
              hazard.recommendations.forEach(rec => {
                recommendations.push({
                  ref: `${hazard.hazardRef}-${rec}`,
                  description: rec,
                  riskLevel: hazard.riskLevel,
                });
              });
            }
          });
          
          console.log("🔍 Total recommendations:", recommendations.length);

          return (
            <Box>
              <Typography variant="h6" gutterBottom>
                Assign Actions
              </Typography>
              <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
                Assign owners and due dates for each recommendation
              </Typography>

              {recommendations.map((rec) => (
                <Card key={rec.ref} sx={{ mb: 2 }}>
                  <CardContent>
                    <Typography variant="body2" gutterBottom>
                      <strong>{rec.ref}:</strong> {rec.description}
                    </Typography>
                    <Chip
                      label={`Risk: ${rec.riskLevel}`}
                      color={getRiskColor(rec.riskLevel) as any}
                      size="small"
                      sx={{ mb: 2 }}
                    />
                    <Grid container spacing={2}>
                      <Grid item xs={12} md={6}>
                        <Autocomplete
                          options={users}
                          getOptionLabel={(user) => user.fullname}
                          value={users.find(u => u.id === actionOwners[rec.ref]) || null}
                          onChange={(_e, value) => {
                            if (value) {
                              setActionOwners({ ...actionOwners, [rec.ref]: value.id });
                            }
                          }}
                          renderInput={(params) => (
                            <TextField {...params} label="Action Owner" required />
                          )}
                        />
                      </Grid>
                      <Grid item xs={12} md={6}>
                        <TextField
                          fullWidth
                          type="date"
                          label="Due Date"
                          value={actionDueDates[rec.ref] || ""}
                          onChange={(e) => {
                            setActionDueDates({ ...actionDueDates, [rec.ref]: e.target.value });
                          }}
                          InputLabelProps={{ shrink: true }}
                          required
                        />
                      </Grid>
                    </Grid>
                  </CardContent>
                </Card>
              ))}

              {recommendations.length === 0 && (
                <Alert severity="warning">
                  No recommendations to assign. Please go back and accept some hazards.
                </Alert>
              )}
            </Box>
          );
        }
        break;

      case 5:
        // Save study and assign actions
        const recommendations: { ref: string; description: string; riskLevel: string }[] = [];
        
        if (studyType === "hazop") {
          generatedNodes.forEach(node => {
            node.findings.forEach(finding => {
              if (finding.accepted) {
                finding.recommendations.forEach(rec => {
                  recommendations.push({
                    ref: `${finding.findingRef}-${rec}`,
                    description: rec,
                    riskLevel: finding.riskLevel,
                  });
                });
              }
            });
          });
        } else {
          generatedHazards.forEach(hazard => {
            if (hazard.accepted) {
              hazard.recommendations.forEach(rec => {
                recommendations.push({
                  ref: `${hazard.hazardRef}-${rec}`,
                  description: rec,
                  riskLevel: hazard.riskLevel,
                });
              });
            }
          });
        }

        return (
          <Box>
            <Typography variant="h6" gutterBottom>
              Assign Actions
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
              Assign owners and due dates for each recommendation
            </Typography>

            {recommendations.map((rec) => (
              <Card key={rec.ref} sx={{ mb: 2 }}>
                <CardContent>
                  <Typography variant="body2" gutterBottom>
                    <strong>{rec.ref}:</strong> {rec.description}
                  </Typography>
                  <Chip
                    label={`Risk: ${rec.riskLevel}`}
                    color={getRiskColor(rec.riskLevel) as any}
                    size="small"
                    sx={{ mb: 2 }}
                  />
                  <Grid container spacing={2}>
                    <Grid item xs={12} md={6}>
                      <Autocomplete
                        options={users}
                        getOptionLabel={(user) => user.fullname}
                        value={users.find(u => u.id === actionOwners[rec.ref]) || null}
                        onChange={(_e, value) => {
                          if (value) {
                            setActionOwners({ ...actionOwners, [rec.ref]: value.id });
                          }
                        }}
                        renderInput={(params) => (
                          <TextField {...params} label="Action Owner" required />
                        )}
                      />
                    </Grid>
                    <Grid item xs={12} md={6}>
                      <TextField
                        fullWidth
                        type="date"
                        label="Due Date"
                        value={actionDueDates[rec.ref] || ""}
                        onChange={(e) => {
                          setActionDueDates({ ...actionDueDates, [rec.ref]: e.target.value });
                        }}
                        InputLabelProps={{ shrink: true }}
                        required
                      />
                    </Grid>
                  </Grid>
                </CardContent>
              </Card>
            ))}

            {recommendations.length === 0 && (
              <Alert severity="warning">
                No recommendations to assign. Please go back and accept some findings/hazards.
              </Alert>
            )}
          </Box>
        );

      default:
        return null;
    }
  };

  return (
    <Box sx={{ p: 3 }}>
      <Typography variant="h4" gutterBottom>
        {t("HAZOP/HAZID Wizard")}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 3 }}>
        AI-assisted Process Hazard Analysis
      </Typography>

      <Stepper activeStep={currentStep} sx={{ mb: 4 }}>
        {steps.map((label) => (
          <Step key={label}>
            <StepLabel>{label}</StepLabel>
          </Step>
        ))}
      </Stepper>

      <Card>
        <CardContent sx={{ minHeight: 400 }}>
          {renderStepContent()}
        </CardContent>
      </Card>

      <Box sx={{ display: "flex", justifyContent: "space-between", mt: 3 }}>
        <Button
          onClick={handleBack}
          disabled={currentStep === 0 || saving}
        >
          Back
        </Button>
        <Box>
          {currentStep > 0 && currentStep < steps.length - 1 && (
            <Button
              variant="outlined"
              startIcon={<ChatIcon />}
              onClick={() => setChatOpen(true)}
              sx={{ mr: 2 }}
            >
              Ask AI
            </Button>
          )}
          {currentStep < steps.length - 1 ? (
            <Button
              variant="contained"
              onClick={handleNext}
              disabled={generating || analyzing}
            >
              Next
            </Button>
          ) : (
            <Button
              variant="contained"
              onClick={handleSaveStudy}
              disabled={saving}
              startIcon={saving ? <CircularProgress size={20} /> : <CheckCircleIcon />}
            >
              {saving ? "Saving..." : "Save Study"}
            </Button>
          )}
        </Box>
      </Box>

      {/* Chat Dialog */}
      <Dialog open={chatOpen} onClose={() => setChatOpen(false)} maxWidth="md" fullWidth>
        <DialogTitle>AI Safety Assistant</DialogTitle>
        <DialogContent>
          <Box sx={{ height: 400, overflowY: "auto", mb: 2 }}>
            {chatHistory.map((msg, index) => (
              <Box
                key={index}
                sx={{
                  mb: 2,
                  p: 2,
                  bgcolor: msg.role === "user" ? "primary.main" : "secondary.main",
                  color: "white",
                  borderRadius: 1,
                  textAlign: msg.role === "user" ? "right" : "left",
                }}
              >
                <Typography variant="body2" sx={{ color: "white" }}>{msg.content}</Typography>
              </Box>
            ))}
            {chatLoading && (
              <Box sx={{ display: "flex", justifyContent: "center", p: 2 }}>
                <CircularProgress size={24} />
              </Box>
            )}
          </Box>
          <TextField
            fullWidth
            multiline
            rows={2}
            placeholder="Ask a question about safety standards, hazards, or risk assessment..."
            value={chatMessage}
            onChange={(e) => setChatMessage(e.target.value)}
            onKeyPress={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSendChat();
              }
            }}
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setChatOpen(false)}>Close</Button>
          <Button
            variant="contained"
            onClick={handleSendChat}
            disabled={chatLoading || !chatMessage.trim()}
          >
            Send
          </Button>
        </DialogActions>
      </Dialog>

      {/* Node Edit Dialog */}
      <NodeEditDialog
        open={nodeDialogOpen}
        node={editingNode}
        onClose={() => {
          setNodeDialogOpen(false);
          setEditingNode(null);
        }}
        onSave={handleSaveNode}
      />
    </Box>
  );
};

export default SmartHAZOP;


// Node Edit Dialog Component
interface NodeEditDialogProps {
  open: boolean;
  node: HazopNode | null;
  onClose: () => void;
  onSave: (node: HazopNode) => void;
}

const NodeEditDialog = ({ open, node, onClose, onSave }: NodeEditDialogProps) => {
  const [nodeNumber, setNodeNumber] = useState("");
  const [description, setDescription] = useState("");
  const [designIntent, setDesignIntent] = useState("");
  const [parameters, setParameters] = useState<string[]>([]);
  const [parameterInput, setParameterInput] = useState("");

  useEffect(() => {
    if (node) {
      setNodeNumber(node.nodeNumber);
      setDescription(node.description);
      setDesignIntent(node.designIntent);
      setParameters(node.parameters);
    } else {
      setNodeNumber("");
      setDescription("");
      setDesignIntent("");
      setParameters([]);
    }
  }, [node]);

  const handleAddParameter = () => {
    if (parameterInput.trim() && !parameters.includes(parameterInput.trim())) {
      setParameters([...parameters, parameterInput.trim()]);
      setParameterInput("");
    }
  };

  const handleRemoveParameter = (param: string) => {
    setParameters(parameters.filter(p => p !== param));
  };

  const handleSave = () => {
    if (!nodeNumber || !description || !designIntent || parameters.length === 0) {
      alert("Please fill in all fields");
      return;
    }

    onSave({
      nodeNumber,
      description,
      designIntent,
      parameters,
      findings: node?.findings || [],
    });
  };

  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth>
      <DialogTitle>{node ? "Edit Node" : "Add Node"}</DialogTitle>
      <DialogContent>
        <Grid container spacing={2} sx={{ mt: 1 }}>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Node Number"
              value={nodeNumber}
              onChange={(e) => setNodeNumber(e.target.value)}
              placeholder="e.g., N-01"
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              multiline
              rows={2}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <TextField
              fullWidth
              label="Design Intent"
              value={designIntent}
              onChange={(e) => setDesignIntent(e.target.value)}
              multiline
              rows={2}
              required
            />
          </Grid>
          <Grid item xs={12}>
            <Box sx={{ display: "flex", gap: 1, mb: 1 }}>
              <TextField
                fullWidth
                label="Add Parameter"
                value={parameterInput}
                onChange={(e) => setParameterInput(e.target.value)}
                onKeyPress={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleAddParameter();
                  }
                }}
                placeholder="e.g., Flow, Pressure, Temperature"
              />
              <Button variant="outlined" onClick={handleAddParameter}>
                Add
              </Button>
            </Box>
            <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
              {parameters.map((param) => (
                <Chip
                  key={param}
                  label={param}
                  onDelete={() => handleRemoveParameter(param)}
                />
              ))}
            </Box>
          </Grid>
        </Grid>
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Cancel</Button>
        <Button variant="contained" onClick={handleSave}>
          Save
        </Button>
      </DialogActions>
    </Dialog>
  );
};
