import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Grid,
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  CircularProgress,
  Alert,
} from "@mui/material";
import {
  ExpandMore as ExpandMoreIcon,
  ArrowBack as ArrowBackIcon,
  Download as DownloadIcon,
} from "@mui/icons-material";
import { useTranslation } from "react-i18next";
import { useToken } from "../context/TokenContext";
import { useAlert } from "../context/AlertContext";
import { API_BASE_URL } from "../API_URL";
import type { HazopStudy, HazopAction } from "../types/hazop";
import dayjs from "dayjs";

const HAZOPDetail = () => {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const { token } = useToken();
  const { showAlert } = useAlert();

  const [study, setStudy] = useState<HazopStudy | null>(null);
  const [actions, setActions] = useState<HazopAction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudy();
  }, [id, token]);

  const fetchStudy = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/hazop/studies/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        setStudy(data.study);
        setActions(data.actions || []);
      } else {
        showAlert("Failed to fetch study", "error");
      }
    } catch (error) {
      showAlert("Error fetching study", "error");
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (level: string) => {
    switch (level) {
      case "Low": return "success";
      case "Medium": return "warning";
      case "High": return "error";
      case "Critical": return "error";
      default: return "default";
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "open": return "error";
      case "in-progress": return "warning";
      case "closed": return "success";
      case "cancelled": return "default";
      default: return "default";
    }
  };

  const handleExport = () => {
    // Use browser's print dialog to save as PDF
    window.print();
  };

  if (loading) {
    return (
      <Box sx={{ display: "flex", justifyContent: "center", p: 5 }}>
        <CircularProgress />
      </Box>
    );
  }

  if (!study) {
    return (
      <Box sx={{ p: 3 }}>
        <Alert severity="error">Study not found</Alert>
      </Box>
    );
  }

  return (
    <Box sx={{ p: 3 }}>
      <Box 
        sx={{ 
          display: "flex", 
          justifyContent: "space-between", 
          mb: 3,
          '@media print': {
            display: 'none',
          },
        }}
      >
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={() => navigate(-1)}
        >
          Back
        </Button>
        <Button
          variant="outlined"
          startIcon={<DownloadIcon />}
          onClick={handleExport}
        >
          Export to PDF
        </Button>
      </Box>

      {/* Study Header */}
      <Card sx={{ mb: 3 }}>
        <CardContent>
          <Typography variant="overline" color="text.secondary" display="block">
            {t("HAZOP/HAZID")}
          </Typography>
          <Typography variant="h5" gutterBottom>
            {study.data?.title || 'Untitled Study'}
          </Typography>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Study Type:</strong> {study.data?.studyType?.toUpperCase() || 'N/A'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Process Type:</strong> {study.data?.processType || 'N/A'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Facility:</strong> {study.data?.facilityName || 'N/A'}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Study Leader:</strong> {study.data?.studyLeader || 'N/A'}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                <strong>Study Date:</strong> {study.data?.studyDate ? dayjs(study.data.studyDate).format("YYYY-MM-DD") : 'N/A'}
              </Typography>
              <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mt: 0.5 }}>
                <Typography variant="body2" color="text.secondary">
                  <strong>Status:</strong>
                </Typography>
                <Chip
                  label={study.data?.status || 'draft'}
                  size="small"
                  color={getStatusColor(study.data?.status || 'draft') as any}
                />
              </Box>
              <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>
                <strong>Total Findings:</strong> {study.data?.totalFindings || 0}
              </Typography>
              <Typography variant="body2" color="text.secondary">
                <strong>Open Actions:</strong> {study.data?.openActions || 0}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary">
                <strong>Process Description:</strong> {study.data?.processDescription || 'N/A'}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary">
                <strong>Materials:</strong> {study.data?.materials || 'N/A'}
              </Typography>
            </Grid>
            {study.data?.studyType === "hazop" && (
              <>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Operating Pressure:</strong> {study.data.operatingPressure}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Operating Temperature:</strong> {study.data.operatingTemperature}
                  </Typography>
                </Grid>
                <Grid item xs={12} md={4}>
                  <Typography variant="body2" color="text.secondary">
                    <strong>Study Phase:</strong> {study.data.studyPhase}
                  </Typography>
                </Grid>
              </>
            )}
            {study.data.studyType === "hazid" && (
              <Grid item xs={12} md={6}>
                <Typography variant="body2" color="text.secondary">
                  <strong>Project Phase:</strong> {study.data.projectPhase}
                </Typography>
              </Grid>
            )}
          </Grid>
        </CardContent>
      </Card>

      {/* HAZOP Nodes and Findings */}
      {study.data.studyType === "hazop" && study.data.nodes && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Nodes and Findings
          </Typography>
          {study.data.nodes.map((node) => (
            <Accordion key={node.nodeNumber}>
              <AccordionSummary expandIcon={<ExpandMoreIcon />}>
                <Typography>
                  {node.nodeNumber}: {node.description} ({node.findings?.length || 0} findings)
                </Typography>
              </AccordionSummary>
              <AccordionDetails>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>Design Intent:</strong> {node.designIntent}
                </Typography>
                <Typography variant="body2" color="text.secondary" gutterBottom>
                  <strong>Parameters:</strong> {node.parameters.join(", ")}
                </Typography>

                {node.findings && node.findings.length > 0 && (
                  <Box sx={{ mt: 2 }}>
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
                  </Box>
                )}
              </AccordionDetails>
            </Accordion>
          ))}
        </Box>
      )}

      {/* HAZID Hazards */}
      {study.data.studyType === "hazid" && study.data.hazards && (
        <Box sx={{ mb: 3 }}>
          <Typography variant="h6" gutterBottom>
            Hazards ({study.data.hazards.length})
          </Typography>
          {study.data.hazards.map((hazard) => (
            <Card key={hazard.hazardRef} sx={{ mb: 2 }}>
              <CardContent>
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
                <Typography variant="body2" gutterBottom>
                  <strong>Affected Parties:</strong> {hazard.affectedParties.join(", ")}
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Safeguards:</strong> {hazard.safeguards.join("; ")}
                </Typography>
                <Typography variant="body2" gutterBottom>
                  <strong>Recommendations:</strong> {hazard.recommendations.join("; ")}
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
              </CardContent>
            </Card>
          ))}
        </Box>
      )}

      {/* Actions */}
      <Box>
        <Typography variant="h6" gutterBottom>
          Actions ({actions.length})
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Finding Ref</TableCell>
                <TableCell>Description</TableCell>
                <TableCell>Risk Level</TableCell>
                <TableCell>Owner</TableCell>
                <TableCell>Due Date</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {actions.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={6} align="center">
                    No actions found
                  </TableCell>
                </TableRow>
              ) : (
                actions.map((action) => (
                  <TableRow key={action.id}>
                    <TableCell>{action.data.findingRef}</TableCell>
                    <TableCell>{action.data.description}</TableCell>
                    <TableCell>
                      <Chip
                        label={action.data.riskLevel}
                        color={getRiskColor(action.data.riskLevel) as any}
                        size="small"
                      />
                    </TableCell>
                    <TableCell>{action.ownerId}</TableCell>
                    <TableCell>{dayjs(action.dueDate).format("YYYY-MM-DD")}</TableCell>
                    <TableCell>
                      <Chip
                        label={action.status}
                        color={getStatusColor(action.status) as any}
                        size="small"
                      />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </Box>
    </Box>
  );
};

export default HAZOPDetail;
