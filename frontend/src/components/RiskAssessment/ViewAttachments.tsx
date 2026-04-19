import { Stack, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { API_BASE_URL, UPLOADS_FILE_BASE_URL } from "../../API_URL";
import { useToken } from "../../context/TokenContext";
import { FormType } from "../../types/Form";
import { Link } from "react-router-dom";

const ViewAttachments = ({ form }: { form: FormType }) => {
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

  return (
    <>
      <Stack width={1} alignItems="end">
        <Stack width={1}>
          <DataGrid
            rows={((form?.attachments as FormType[]) || []).map(
              (item: FormType) => ({
                ...item,
                updatedBy: users?.[item.updatedBy as string],
                id: item.id,
                documentRef: item.documentRef as string,
              }),
            )}
            columns={[
              {
                field: "documentName",
                headerName: "Document",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
                renderCell: (params) => {
                  return (
                    <Typography
                      component={Link}
                      to={`${UPLOADS_FILE_BASE_URL}/${form[params.row.documentRef]}`}
                      color="primary"
                      target="_blank"
                      fontSize={14}
                    >
                      {params.value}
                    </Typography>
                  );
                },
              },
              {
                field: "updatedBy",
                headerName: "Updated By",
                flex: 1,
                sortable: false,
                disableColumnMenu: true,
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
    </>
  );
};

export default ViewAttachments;
