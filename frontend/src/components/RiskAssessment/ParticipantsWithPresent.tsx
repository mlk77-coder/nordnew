import { AddRounded, DeleteRounded } from "@mui/icons-material";
import {
  Button,
  Checkbox,
  Dialog,
  DialogContent,
  Grid2,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { API_BASE_URL } from "../../API_URL";
import { useAlert } from "../../context/AlertContext";
import { useToken } from "../../context/TokenContext";
import { FormType } from "../../types/Form";
import InputField from "../InputField";

const ParticipantsWithPresent = ({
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
    name: "",
    position: "",
  });
  const { closeAlert, showAlert } = useAlert();
  const [users, setUsers] = useState<{ [key: string]: string } | null>(null);
  const { activeProject, token } = useToken();

  useEffect(() => {
    if (users) return;
    (async () => {
      const res = await fetch(
        `${API_BASE_URL}/users?projectId=${activeProject?.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();
      const u: { [key: string]: string } = {};
      data.forEach((item: { id: string; fullname: string }) => {
        u[item.id] = item.fullname;
      });
      setUsers(u);
    })();
  }, [activeProject?.id, token, users]);

  const handleAddParticipant = () => {
    closeAlert();
    if (!tmpForm.name || !tmpForm.position) {
      showAlert("Please fill all fields", "error");
      return;
    }

    const newParticipant = {
      id: Date.now(),
      name: tmpForm.name,
      position: tmpForm.position,
    };

    const currentParticipants = (form?.participants as FormType[]) || [];
    setForm((prev) => ({
      ...prev,
      participants: [...currentParticipants, newParticipant],
    }));

    setTmpForm({
      name: "",
      position: "",
    });
    setOpen(false);
  };

  const handleDeleteParticipant = (id: number) => {
    const currentParticipants = (form?.participants as FormType[]) || [];
    const updatedParticipants = currentParticipants.filter(
      (participant: FormType) => participant.id !== id,
    );
    setForm((prev) => ({
      ...prev,
      participants: updatedParticipants,
    }));
  };

  useEffect(() => {
    if (!form.participants && editForm) {
      setForm((prev) => ({
        ...prev,
        participants: editForm.participants,
      }));
    }
  }, [editForm, form.participants, setForm]);

  const handleParticipantToggle = (id: number, present: boolean) => {
    const currentParticipants = (form?.participants as FormType[]) || [];
    const updatedParticipants = currentParticipants.map(
      (participant: FormType) => {
        if (participant.id === id) {
          return {
            ...participant,
            present: present ? "true" : "false",
          };
        }
        return participant;
      },
    );
    setForm((prev) => ({
      ...prev,
      participants: updatedParticipants,
    }));
  };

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
          Add Participant
          <AddRounded />
        </Button>
        <Stack width={1}>
          <DataGrid
            rows={((form?.participants as FormType[]) || []).map(
              (item: FormType) => ({
                ...item,
                name: users?.[item.name as string],
                id: item.id,
              }),
            )}
            columns={[
              {
                field: "name",
                headerName: "Name",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
              },
              {
                field: "position",
                headerName: "Position",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
              },
              {
                field: "present",
                headerName: "Present",
                width: 100,
                sortable: false,
                disableColumnMenu: true,
                renderCell: (params) => (
                  <Checkbox
                    onChange={(e) => {
                      console.log(params.row);

                      handleParticipantToggle(
                        params.row.id as number,
                        e.target.checked,
                      );
                    }}
                    checked={params.value === "true"}
                  />
                ),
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
                      handleDeleteParticipant(params.row.id as number)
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
            Add Participant
          </Typography>

          <Grid2 container spacing={2}>
            <InputField
              input={{
                label: "Name",
                name: "name",
                height: "medium",
                size: "full",
                type: "user-select",
              }}
              form={tmpForm}
              setForm={setTmpForm}
            />
            <InputField
              input={{
                label: "Position",
                name: "position",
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
            onClick={handleAddParticipant}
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

export default ParticipantsWithPresent;
