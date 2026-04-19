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
import { API_BASE_URL } from "../../API_URL";
import { useAlert } from "../../context/AlertContext";
import { useToken } from "../../context/TokenContext";
import { FormType } from "../../types/Form";
import InputField from "../InputField";

const ActionLogs = ({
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
    task: "",
    action: "",
    date: "",
    responsible: "",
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

  const handleAddActionLog = () => {
    closeAlert();
    if (
      !tmpForm.task ||
      !tmpForm.action ||
      !tmpForm.date ||
      !tmpForm.responsible
    ) {
      showAlert("Please fill all fields", "error");
      return;
    }

    const newActionLog = {
      id: Date.now(),
      task: tmpForm.task,
      action: tmpForm.action,
      date: tmpForm.date,
      responsible: tmpForm.responsible,
    };

    const currentActionLogs = (form?.actionLogs as FormType[]) || [];
    setForm((prev) => ({
      ...prev,
      actionLogs: [...currentActionLogs, newActionLog],
    }));

    setTmpForm({
      task: "",
      action: "",
      date: "",
      responsible: "",
    });
    setOpen(false);
  };

  const handleDeleteActionLog = (id: number) => {
    const currentActionLogs = (form?.actionLogs as FormType[]) || [];
    const updatedActionLogs = currentActionLogs.filter(
      (actionLog: FormType) => actionLog.id !== id,
    );
    setForm((prev) => ({
      ...prev,
      actionLogs: updatedActionLogs,
    }));
  };

  useEffect(() => {
    if (!form.actionLogs && editForm) {
      setForm((prev) => ({
        ...prev,
        actionLogs: editForm.actionLogs,
      }));
    }
  }, [editForm, form.actionLogs, setForm]);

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
          Add Action Log
          <AddRounded />
        </Button>
        <Stack width={1}>
          <DataGrid
            rows={((form?.actionLogs as FormType[]) || []).map(
              (item: FormType) => ({
                ...item,
                responsible: users?.[item.responsible as string],
                id: item.id,
              }),
            )}
            columns={[
              {
                field: "task",
                headerName: "Task",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
              },
              {
                field: "action",
                headerName: "Action",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
              },
              {
                field: "date",
                headerName: "Date",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
              },
              {
                field: "responsible",
                headerName: "Responsible",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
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
                      handleDeleteActionLog(params.row.id as number)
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
            Add Action Log
          </Typography>

          <Grid2 container spacing={2}>
            <InputField
              input={{
                label: "Task",
                name: "task",
                size: "full",
              }}
              form={tmpForm}
              setForm={setTmpForm}
            />
            <InputField
              input={{
                label: "Action",
                name: "action",
                size: "full",
                type: "textarea",
              }}
              form={tmpForm}
              setForm={setTmpForm}
            />
            <InputField
              input={{
                label: "Date",
                name: "date",
                size: "full",
                type: "date",
              }}
              form={tmpForm}
              setForm={setTmpForm}
            />
            <InputField
              input={{
                label: "Responsible",
                name: "responsible",
                size: "full",
                type: "user-select",
              }}
              form={tmpForm}
              setForm={setTmpForm}
            />
          </Grid2>

          <Button
            variant="contained"
            fullWidth
            onClick={handleAddActionLog}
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

export default ActionLogs;
