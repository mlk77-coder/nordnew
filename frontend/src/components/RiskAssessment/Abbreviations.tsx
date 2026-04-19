import { AddRounded, DeleteRounded } from "@mui/icons-material";
import {
  Button,
  Dialog,
  DialogContent,
  Grid2,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useAlert } from "../../context/AlertContext";
import { FormType } from "../../types/Form";
import InputField from "../InputField";
import RiskRatingScoreExplained from "../RiskRatingScoreExplained";

const Abbreviations = ({
  form,
  setForm,
  editForm,
}: {
  form: FormType;
  setForm: Dispatch<SetStateAction<FormType>>;
  editForm?: FormType;
}) => {
  const [open, setOpen] = useState(false);
  const [tmpForm, setTmpForm] = useState<FormType>({
    abbreviation: "",
    description: "",
  });
  const { closeAlert, showAlert } = useAlert();

  const handleProcessRowUpdate = (newRow: FormType) => {
    const currentAbbreviations = (form?.abbreviations as FormType[]) || [];
    const updatedAbbreviations = currentAbbreviations.map(
      (abbreviation: FormType) =>
        abbreviation.id === newRow.id ? newRow : abbreviation,
    );
    setForm((prev) => ({
      ...prev,
      abbreviations: updatedAbbreviations,
    }));
    return newRow;
  };

  const handleAddAbbreviation = () => {
    closeAlert();
    if (!tmpForm.abbreviation || !tmpForm.description) {
      showAlert("Please fill all fields", "error");
      return;
    }

    const newAbbreviation = {
      id: Date.now(),
      abbreviation: tmpForm.abbreviation,
      description: tmpForm.description,
    };

    const currentAbbreviations = (form?.abbreviations as FormType[]) || [];
    setForm((prev) => ({
      ...prev,
      abbreviations: [...currentAbbreviations, newAbbreviation],
    }));

    setTmpForm({
      abbreviation: "",
      description: "",
    });
    setOpen(false);
  };

  const handleDeleteAbbreviation = (id: number) => {
    const currentAbbreviations = (form?.abbreviations as FormType[]) || [];
    const updatedAbbreviations = currentAbbreviations.filter(
      (abbreviation: FormType) => abbreviation.id !== id,
    );
    setForm((prev) => ({
      ...prev,
      abbreviations: updatedAbbreviations,
    }));
  };

  useEffect(() => {
    if (!form.abbreviations && editForm) {
      setForm((prev) => ({
        ...prev,
        abbreviations: editForm.abbreviations,
      }));
    }
  }, [editForm, form.abbreviations, setForm]);

  useEffect(() => {
    setForm((prev) => ({
      ...prev,
      abbreviations: [
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "PPE",
          description: "Personal Protective Equipment",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "SDS",
          description: "Safety Data Sheet",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "LTI",
          description: "Lost Time Injury",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "TRIR",
          description: "Total Recordable Incident Rate",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "HIRA",
          description: "Hazard Identification and Risk Assessment",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "JSA",
          description: "Job Safety Analysis",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "OHA",
          description: "Occupational Health and Safety",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "EHS",
          description: "Environment, Health, and Safety",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "IOS",
          description: "International Organization for Standardization",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "KPI",
          description: "Key Performance Indicator",
        },
        {
          id: Date.now() - Math.random() * 1000,
          abbreviation: "NCR",
          description: "Non-Conformance Report",
        },
      ],
    }));
  }, [setForm]);

  return (
    <>
      <Stack width={1} alignItems="end">
        <Button
          variant="contained"
          onClick={() => setOpen(true)}
          sx={{
            gap: 1,
            py: 1,
            px: 2,
            mb: 2,
          }}
        >
          Add Abbreviation
          <AddRounded />
        </Button>
        <Stack width={1}>
          <DataGrid
            rows={(form?.abbreviations as FormType[]) || []}
            processRowUpdate={handleProcessRowUpdate}
            columns={[
              {
                field: "abbreviation",
                headerName: "Abbreviation",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
                editable: true,
              },
              {
                field: "description",
                headerName: "Description",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
                editable: true,
              },
              {
                field: "actions",
                headerName: "Actions",
                width: 100,
                sortable: false,
                disableColumnMenu: true,
                renderCell: (params) => (
                  <IconButton
                    color="error"
                    onClick={() =>
                      handleDeleteAbbreviation(params.row.id as number)
                    }
                    size="small"
                  >
                    <DeleteRounded />
                  </IconButton>
                ),
              },
            ]}
            hideFooter
            sx={{
              "& .MuiDataGrid-cell": {
                border: "none",
              },
              "& .MuiDataGrid-columnHeader": {
                backgroundColor: "secondary.light",
                "*": {
                  fontWeight: 700,
                },
              },
              "& .MuiDataGrid-columnHeaderRow": {
                backgroundColor: "secondary.light",
              },
              "& .MuiDataGrid-footerContainer": {
                borderTop: "none",
                backgroundColor: "secondary.light",
              },
              "& .MuiDataGrid-row": {
                cursor: "pointer",
                "&:nth-of-type(even)": {
                  backgroundColor: "secondary.light",
                  borderTop: (theme) =>
                    "1px solid " + theme.palette.secondary.main + " !important",
                  borderBottom: (theme) =>
                    "1px solid " + theme.palette.secondary.main + " !important",
                },
                "&:nth-of-type(odd)": {
                  backgroundColor: "white",
                },
              },
            }}
          />
        </Stack>
        <Stack width={1} mt={2}>
          <RiskRatingScoreExplained />
        </Stack>
      </Stack>

      <Dialog
        open={open}
        onClose={() => setOpen(false)}
        maxWidth="sm"
        fullWidth
        slotProps={{
          paper: {
            sx: {
              bgcolor: "secondary.light",
              p: 2,
            },
          },
        }}
      >
        <DialogContent>
          <Typography
            variant="h5"
            fontWeight={700}
            color="primary"
            textAlign="center"
            mb={3}
          >
            Add Abbreviation
          </Typography>

          <Grid2 container spacing={2}>
            <InputField
              input={{
                label: "Abbreviation",
                name: "abbreviation",
                height: "medium",
                size: "full",
              }}
              form={tmpForm}
              setForm={setTmpForm}
            />
            <InputField
              input={{
                label: "Description",
                name: "description",
                size: "full",
                height: "medium",
              }}
              form={tmpForm}
              setForm={setTmpForm}
            />
          </Grid2>

          <Button
            variant="contained"
            fullWidth
            size="large"
            onClick={handleAddAbbreviation}
            sx={{
              mt: 3,
            }}
          >
            Submit
          </Button>
        </DialogContent>
      </Dialog>
    </>
  );
};

export default Abbreviations;
