import { Box, Button, Grid2, Stack } from "@mui/material";
import { DataGrid, GridColDef } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { FormType, SheetData } from "../../types/Form";

interface SheetRow {
  [key: string]: number | string;
}

const getRiskRating = (score: number): string => {
  if (score < 6) return "Low";
  if (score < 12) return "Medium";
  return "High";
};

const ViewSheet = ({
  form,
  isMultipleSheets = false,
}: {
  form: FormType;
  isMultipleSheets?: boolean;
}) => {
  const [sheets, setSheets] = useState<SheetData[]>([
    { id: 1, rows: [], nextRowId: 1 },
  ]);
  const [activeSheetId, setActiveSheetId] = useState<number>(1);

  const activeSheet = sheets.find((sheet) => sheet.id === activeSheetId);
  const rows = activeSheet?.rows || [];

  const columns: GridColDef[] = [
    {
      field: "id",
      headerName: "ID",
      width: 70,
    },
    {
      field: "activity",
      headerName: "Activity",
      width: 150,
    },
    {
      field: "hazards",
      headerName: "Hazards",
      width: 150,
    },
    {
      field: "peopleInvolved",
      headerName: "People Involved",
      width: 150,
    },
    {
      field: "likelihood",
      headerName: "L (Base)",
      width: 100,
      type: "singleSelect",
      valueOptions: [1, 2, 3, 4, 5],
    },
    {
      field: "severity",
      headerName: "S (Base)",
      width: 100,
      type: "singleSelect",
      valueOptions: [1, 2, 3, 4, 5],
    },
    {
      field: "riskScore",
      headerName: "Risk Score (Base)",
      width: 150,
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
    },
    {
      field: "residualLikelihood",
      headerName: "L (Residual)",
      width: 120,
      type: "singleSelect",
      valueOptions: [1, 2, 3, 4, 5],
    },
    {
      field: "residualSeverity",
      headerName: "S (Residual)",
      width: 120,
      type: "singleSelect",
      valueOptions: [1, 2, 3, 4, 5],
    },
    {
      field: "residualRiskScore",
      headerName: "Risk Score (Residual)",
      width: 180,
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
    },
  ];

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
    if (form?.sheets) {
      const sheets = form.sheets as SheetData[];
      setSheets(sheets);
      if (form.activeSheetId) {
        setActiveSheetId(form.activeSheetId as number);
      }
    }
  }, [form.sheets, form.activeSheetId]);

  return (
    <Box width={1}>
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
                  }}
                >
                  Sheet {i + 1}
                </Button>
              </Box>
            </Grid2>
          ))}
        </Grid2>
      )}
      <Stack>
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

export default ViewSheet;
