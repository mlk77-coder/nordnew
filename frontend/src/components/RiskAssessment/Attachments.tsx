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

const Attachments = ({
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
    updatedBy: "",
    document: null,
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

  const handleAddAttachment = () => {
    closeAlert();
    if (!tmpForm.document || !tmpForm.updatedBy) {
      showAlert("Please fill all fields", "error");
      return;
    }

    const currentAttachments = (form?.attachments as FormType[]) || [];
    const attachmentNumber = currentAttachments.length + 1;
    const attachmentKey = `attachment${attachmentNumber}`;

    const attachmentId = Date.now();
    const newAttachment = {
      id: attachmentId,
      documentRef: attachmentKey,
      documentName: (tmpForm.document as FileList)[0].name,
      updatedBy: tmpForm.updatedBy,
    };

    setForm((prev) => ({
      ...prev,
      attachments: [...currentAttachments, newAttachment],
      [attachmentKey]: tmpForm.document,
    }));

    setTmpForm({
      updatedBy: "",
      document: null,
    });
    setOpen(false);
  };

  const handleDeleteAttachment = (id: number) => {
    const currentAttachments = (form?.attachments as FormType[]) || [];

    const documentRef =
      (currentAttachments.find((attachment: FormType) => attachment.id === id)
        ?.documentRef as string) || "";

    const updatedAttachments = currentAttachments.filter(
      (attachment: FormType) => attachment.id !== id,
    );

    setForm((prev) => {
      const updated = {
        ...prev,
        attachments: updatedAttachments,
      } as FormType;

      const { [documentRef]: _, ...rest } = updated;

      return rest;
    });
  };

  useEffect(() => {
    if (!form.attachments && editForm) {
      setForm((prev) => ({
        ...prev,
        attachments: editForm.attachments,
      }));
    }
  }, [editForm, form.attachments, setForm]);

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
          Add Attachment
          <AddRounded />
        </Button>
        <Stack width={1}>
          <DataGrid
            rows={((form?.attachments as FormType[]) || []).map(
              (item: FormType) => ({
                ...item,
                updatedBy: users?.[item.updatedBy as string],
                id: item.id,
              }),
            )}
            columns={[
              {
                field: "documentName",
                headerName: "Document",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
              },
              {
                field: "updatedBy",
                headerName: "Updated By",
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
                      handleDeleteAttachment(params.row.id as number)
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
            Add Attachment
          </Typography>

          <Grid2 container spacing={2}>
            <InputField
              input={{
                label: "Document",
                name: "document",
                size: "full",
                type: "file",
              }}
              form={tmpForm}
              setForm={setTmpForm}
            />
            <InputField
              input={{
                label: "Updated By",
                name: "updatedBy",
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
            onClick={handleAddAttachment}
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

export default Attachments;
