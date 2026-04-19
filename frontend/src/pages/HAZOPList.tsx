import { useState, useEffect } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Box, Typography, IconButton, Dialog, DialogTitle, DialogContent, DialogContentText, DialogActions, Button } from "@mui/material";
import { Delete as DeleteIcon } from "@mui/icons-material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useToken } from "../context/TokenContext";
import { useAlert } from "../context/AlertContext";
import { hazopColumns } from "../data/HAZOP/columns";
import { API_BASE_URL } from "../API_URL";

const HAZOPList = () => {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const projectIdFromUrl = searchParams.get("projectId");
  const { token, activeProject } = useToken();
  const { showAlert } = useAlert();
  
  // Use projectId from URL or fall back to active project
  const projectId = projectIdFromUrl || activeProject?.id;

  const [studies, setStudies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [studyToDelete, setStudyToDelete] = useState<any>(null);

  useEffect(() => {
    fetchStudies();
  }, [projectId, token]);

  const fetchStudies = async () => {
    if (!projectId) {
      setLoading(false);
      return;
    }
    
    setLoading(true);
    try {
      const url = `${API_BASE_URL}/hazop/studies?projectId=${projectId}`;
      
      const res = await fetch(url, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        const data = await res.json();
        
        // Map the data to match column field names exactly
        const mappedData = data.map((study: any) => ({
          id: study.id,
          formattedId: study.formattedId,
          title: study.data?.title || t("hazop.untitled"),
          studyType: study.data?.studyType || 'unknown',
          processType: study.data?.processType || 'N/A',
          projectPhase: study.data?.projectPhase || study.data?.studyPhase || 'N/A',
          studyLeader: study.data?.studyLeader || 'N/A',
          createdAt: study.createdAt,
        }));
        
        setStudies(mappedData);
      } else {
        showAlert(t("hazop.fetch_failed"), "error");
      }
    } catch (error) {
      console.error("Error fetching studies:", error);
      showAlert(t("hazop.fetch_error"), "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClick = (study: any, event: React.MouseEvent) => {
    event.stopPropagation(); // Prevent row click
    setStudyToDelete(study);
    setDeleteDialogOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!studyToDelete) return;

    try {
      const res = await fetch(`${API_BASE_URL}/hazop/studies/${studyToDelete.id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      if (res.ok) {
        showAlert(t("hazop.deleted_ok"), "success");
        fetchStudies(); // Refresh the list
      } else {
        showAlert(t("hazop.delete_failed"), "error");
      }
    } catch (error) {
      showAlert(t("hazop.delete_error"), "error");
    } finally {
      setDeleteDialogOpen(false);
      setStudyToDelete(null);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteDialogOpen(false);
    setStudyToDelete(null);
  };

  // Add Actions column to the columns array
  const columnsWithActions: GridColDef[] = [
    ...hazopColumns,
    {
      field: "actions",
      headerName: t("hazop.actions_header"),
      width: 100,
      sortable: false,
      filterable: false,
      renderCell: (params) => (
        <IconButton
          color="error"
          onClick={(e) => handleDeleteClick(params.row, e)}
          size="small"
        >
          <DeleteIcon />
        </IconButton>
      ),
    },
  ];

  return (
    <Box sx={{ p: 3 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", mb: 3 }}>
        <Typography variant="h4">{t("hazop.studies_title")}</Typography>
      </Box>

      <DataGrid
        rows={studies}
        columns={columnsWithActions}
        loading={loading}
        autoHeight
        pageSizeOptions={[10, 25, 50]}
        initialState={{
          pagination: { paginationModel: { pageSize: 10 } },
        }}
        onRowClick={(params) => {
          navigate(`/safety-tools/hazop/${params.id}?projectId=${projectId}`);
        }}
        sx={{
          "& .MuiDataGrid-cell": {
            py: 1,
          },
          "& .MuiDataGrid-row": {
            cursor: "pointer",
          },
        }}
      />

      {/* Delete Confirmation Dialog */}
      <Dialog
        open={deleteDialogOpen}
        onClose={handleDeleteCancel}
      >
        <DialogTitle>{t("hazop.delete_title")}</DialogTitle>
        <DialogContent>
          <DialogContentText>
            {t("hazop.delete_confirm", { title: studyToDelete?.title ?? "" })}
          </DialogContentText>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDeleteCancel}>{t("Cancel")}</Button>
          <Button onClick={handleDeleteConfirm} color="error" variant="contained">
            {t("Delete")}
          </Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default HAZOPList;
