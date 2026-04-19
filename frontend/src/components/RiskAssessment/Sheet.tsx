import { AddRounded, DeleteRounded } from "@mui/icons-material";
import { Box, Button, Grid2, IconButton, Stack } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react";
import { useAIFormAssist } from "../../context/AIFormAssistContext";
import { FormType, SheetData } from "../../types/Form";

interface SheetRow {
  [key: string]: number | string;
}

const getRiskRating = (score: number): string => {
  if (score < 6) return "Low";
  if (score < 12) return "Medium";
  return "High";
};

const Sheet = ({
  form,
  setForm,
  editForm,
  isMultipleSheets = false,
}: {
  form: FormType;
  setForm: Dispatch<SetStateAction<FormType>>;
  editForm?: FormType;
  isMultipleSheets?: boolean;
}) => {
  const aiFormAssist = useAIFormAssist();
  const [sheets, setSheets] = useState<SheetData[]>([
    { id: 1, rows: [], nextRowId: 1 },
  ]);
  const [activeSheetId, setActiveSheetId] = useState<number>(1);
  const [nextSheetId, setNextSheetId] = useState(2);
  const lastPushedSheetsRef = useRef<string>("");

  const activeSheet = sheets.find((sheet) => sheet.id === activeSheetId);
  const rows = activeSheet?.rows || [];
  const nextId = activeSheet?.nextRowId || 1;

  useEffect(() => {
    setForm((prev) => ({ ...prev, sheets, activeSheetId }));
    lastPushedSheetsRef.current = JSON.stringify(sheets);
  }, [sheets, activeSheetId, setForm]);

  useEffect(() => {
    const fs = form.sheets as SheetData[] | undefined;
    if (!fs || !Array.isArray(fs) || fs.length === 0) return;
    const serialized = JSON.stringify(fs);
    if (serialized === lastPushedSheetsRef.current) return;
    lastPushedSheetsRef.current = serialized;
    setSheets(fs);
    if (form.activeSheetId) setActiveSheetId(form.activeSheetId as number);
  }, [form.sheets, form.activeSheetId]);

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      width: 70,
      editable: false,
    },
    {
      field: "activity",
      headerName: "Activity",
      width: 150,
      editable: true,
    },
    {
      field: "hazards",
      headerName: "Hazards",
      width: 150,
      editable: true,
    },
    {
      field: "peopleInvolved",
      headerName: "People Involved",
      width: 150,
      editable: true,
    },
    {
      field: "likelihood",
      headerName: "L (Base)",
      width: 100,
      editable: true,
      type: "singleSelect",
      valueOptions: [1, 2, 3, 4, 5],
    },
    {
      field: "severity",
      headerName: "S (Base)",
      width: 100,
      editable: true,
      type: "singleSelect",
      valueOptions: [1, 2, 3, 4, 5],
    },
    {
      field: "riskScore",
      headerName: "Risk Score (Base)",
      width: 150,
      editable: false,
      type: "number",
      valueGetter: (_value, row) => {
        const likelihood = Number(row.likelihood) || 0;
        const severity = Number(row.severity) || 0;
        return likelihood * severity;
      },
    },
    {
      field: "riskRating",
      headerName: "Risk Level (Base)",
      width: 150,
      editable: false,
      valueGetter: (_value, row) => {
        const likelihood = Number(row.likelihood) || 0;
        const severity = Number(row.severity) || 0;
        const score = likelihood * severity;
        return getRiskRating(score);
      },
      cellClassName: (params) => {
        const rating = params.value as string;
        return rating;
      },
    },
    {
      field: "controlMeasures",
      headerName: "Control Measures",
      width: 200,
      editable: true,
    },
    {
      field: "residualLikelihood",
      headerName: "L (Residual)",
      width: 120,
      editable: true,
      type: "singleSelect",
      valueOptions: [1, 2, 3, 4, 5],
    },
    {
      field: "residualSeverity",
      headerName: "S (Residual)",
      width: 120,
      editable: true,
      type: "singleSelect",
      valueOptions: [1, 2, 3, 4, 5],
    },
    {
      field: "residualRiskScore",
      headerName: "Risk Score (Residual)",
      width: 180,
      editable: false,
      type: "number",
      valueGetter: (_value, row) => {
        const likelihood = Number(row.residualLikelihood) || 0;
        const severity = Number(row.residualSeverity) || 0;
        return likelihood * severity;
      },
    },
    {
      field: "residualRiskRating",
      headerName: "Risk Level (Residual)",
      width: 180,
      editable: false,
      valueGetter: (_value, row) => {
        const likelihood = Number(row.residualLikelihood) || 0;
        const severity = Number(row.residualSeverity) || 0;
        const score = likelihood * severity;
        return getRiskRating(score);
      },
      cellClassName: (params) => {
        const rating = params.value as string;
        return rating;
      },
    },
    {
      field: "responsiblePerson",
      headerName: "Person Responsible",
      width: 180,
      editable: true,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 100,
      editable: false,
      sortable: false,
      renderCell: (params) => (
        <IconButton
          color="error"
          size="small"
          onClick={() => handleDeleteRow(params.row.id as number)}
          sx={{ mx: "auto" }}
        >
          <DeleteRounded fontSize="small" />
        </IconButton>
      ),
    },
  ];

  const handleAddRow = () => {
    const newRow = {
      id: nextId,
      activity: "",
      hazards: "",
      peopleInvolved: "",
      likelihood: 1,
      severity: 1,
      riskScore: 1,
      riskRating: "",
      controlMeasures: "",
      residualLikelihood: 1,
      residualSeverity: 1,
      residualRiskScore: 1,
      residualRiskRating: "",
      responsiblePerson: "",
    };
    setSheets((prevSheets) =>
      prevSheets.map((sheet) =>
        sheet.id === activeSheetId
          ? {
              ...sheet,
              rows: [...sheet.rows, newRow],
              nextRowId: sheet.nextRowId + 1,
            }
          : sheet,
      ),
    );
  };

  const handleProcessRowUpdate = (newRow: SheetRow) => {
    const likelihood = Number(newRow.likelihood) || 0;
    const severity = Number(newRow.severity) || 0;
    const riskScore = likelihood * severity;
    const riskRating = getRiskRating(riskScore);

    const residualLikelihood = Number(newRow.residualLikelihood) || 0;
    const residualSeverity = Number(newRow.residualSeverity) || 0;
    const residualRiskScore = residualLikelihood * residualSeverity;
    const residualRiskRating = getRiskRating(residualRiskScore);

    const updatedRow = {
      ...newRow,
      riskScore,
      riskRating,
      residualRiskScore,
      residualRiskRating,
    };

    setSheets((prevSheets) =>
      prevSheets.map((sheet) =>
        sheet.id === activeSheetId
          ? {
              ...sheet,
              rows: sheet.rows.map((row) =>
                row.id === newRow.id ? updatedRow : row,
              ),
            }
          : sheet,
      ),
    );
    return updatedRow;
  };

  useEffect(() => {
    if (editForm?.sheets) {
      const sheets = editForm.sheets as SheetData[];
      setSheets(sheets);
      if (form.activeSheetId) {
        setActiveSheetId(form.activeSheetId as number);
      }
      const maxSheetId = sheets.reduce(
        (max, sheet) => Math.max(max, sheet.id || 0),
        0,
      );
      setNextSheetId(maxSheetId + 1);
    }
  }, [editForm, form.activeSheetId]);

  const handleAddSheet = () => {
    const newSheet: SheetData = {
      id: nextSheetId,
      rows: [],
      nextRowId: 1,
    };
    setSheets((prevSheets) => [...prevSheets, newSheet]);
    setNextSheetId(nextSheetId + 1);
    setActiveSheetId(newSheet.id);
  };

  const handleDeleteRow = (rowId: number) => {
    setSheets((prevSheets) =>
      prevSheets.map((sheet) =>
        sheet.id === activeSheetId
          ? {
              ...sheet,
              rows: sheet.rows.filter((row) => row.id !== rowId),
            }
          : sheet,
      ),
    );
  };

  const handleDeleteSheet = (sheetId: number) => {
    if (sheets.length <= 1) {
      return;
    }
    const updatedSheets = sheets.filter((sheet) => sheet.id !== sheetId);
    setSheets(updatedSheets);
    if (activeSheetId === sheetId) {
      setActiveSheetId(updatedSheets[0].id);
    }
  };

  return (
    <Box width={1}>
      <Stack
        justifyContent="end"
        mb={2}
        direction={{ xs: "column", sm: "row" }}
        gap={{ xs: 1, sm: 2 }}
      >
        {isMultipleSheets && (
          <Button
            variant="contained"
            onClick={handleAddSheet}
            sx={{
              gap: 1,
              py: 1,
              px: 2,
              justifyContent: "space-between",
            }}
          >
            Add New Sheet
            <AddRounded />
          </Button>
        )}
        <Button
          variant="contained"
          onClick={handleAddRow}
          sx={{
            gap: 1,
            py: 1,
            px: 2,
            justifyContent: "space-between",
          }}
        >
          Add New Row
          <AddRounded />
        </Button>
      </Stack>
      {isMultipleSheets && sheets.length > 1 && (
        <Grid2 container spacing={1} mb={2}>
          {sheets.map((sheet, i) => (
            <Grid2 size={{ xs: 12, sm: 4, md: 3, lg: 12 / 5 }} key={sheet.id}>
              <Box sx={{ position: "relative", flex: 1 }}>
                <Button
                  fullWidth
                  variant={
                    activeSheetId === sheet.id ? "contained" : "outlined"
                  }
                  onClick={() => setActiveSheetId(sheet.id)}
                  sx={{
                    py: 1,
                    px: 2,
                    pr: 5,
                    justifyContent: "start",
                  }}
                >
                  Sheet {i + 1}
                </Button>
                {sheets.length > 1 && (
                  <IconButton
                    size="small"
                    onClick={() => handleDeleteSheet(sheet.id)}
                    sx={{
                      color:
                        activeSheetId === sheet.id
                          ? "secondary.light"
                          : "primary.main",
                      position: "absolute",
                      right: 4,
                      top: "50%",
                      transform: "translateY(-50%)",
                    }}
                  >
                    <DeleteRounded fontSize="small" />
                  </IconButton>
                )}
              </Box>
            </Grid2>
          ))}
        </Grid2>
      )}
      <Stack
        sx={
          aiFormAssist?.isFieldHighlighted("sheets")
            ? {
                outline: "2px solid #36D399",
                borderRadius: 1,
                p: 0.5,
              }
            : {}
        }
      >
        <DataGrid
          rows={rows}
          columns={columns}
          processRowUpdate={handleProcessRowUpdate}
          sx={{
            "& .MuiDataGrid-cell": {
              borderRight: "1px solid #e0e0e0",
            },
            "& .MuiDataGrid-cell.High": {
              backgroundColor: "#FF7272",
              color: "#000",
            },
            "& .MuiDataGrid-cell.Medium": {
              backgroundColor: "#FFF172",
              color: "#000",
            },
            "& .MuiDataGrid-cell.Low": {
              backgroundColor: "#36D399",
              color: "#000",
            },
            "& .MuiSelect-select": {
              fontSize: "0.875rem",
              padding: "8px",
            },
            "& .MuiInputBase-root": {
              fontSize: "0.875rem",
            },
          }}
        />
      </Stack>
    </Box>
  );
};

export default Sheet;
