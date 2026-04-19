import { Container, IconButton, Stack, Typography } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { useEffect, useState } from "react";
import { SDSColumns } from "../data/SDS/columns";
import { DownloadRounded } from "@mui/icons-material";
import { API_BASE_URL, SDS_FILE_BASE_URL } from "../API_URL";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router-dom";

const SDSCatalog = () => {
  const [loading, setLoading] = useState(true);
  const [data, setData] = useState<any[]>([]);
  const { t } = useTranslation();
  const { projectId } = useParams<{ projectId: string }>();
  const [project, setProject] = useState<null | {
    name: string;
    location: string;
    Company: {
      name: string;
    };
  }>(null);

  useEffect(() => {
    (async () => {
      setLoading(true);
      const res = await fetch(
        `${API_BASE_URL}/sds/public?projectId=${projectId}`,
      );
      const data = await res.json();
      setProject(data.projectInfo);
      setData(data.sds);
      setLoading(false);
    })();
  }, [projectId]);

  return (
    <Container>
      <Stack minHeight="200px" p={2}>
        <Typography variant="h4" fontWeight={700} color="primary" mb={2}>
          Substance Catalog
        </Typography>
        <Typography color="primary" mb={2}>
          Project name: <b>{project?.name}</b>
          <br />
          Project location: <b>{project?.location}</b>
          <br />
          Company name: <b>{project?.Company.name}</b>
        </Typography>
        <DataGrid
          loading={loading}
          rows={data}
          columns={[
            ...SDSColumns.map((col) => ({
              ...col,
              flex: 1,
              sortable: false,
              filterable: false,
              hideable: false,
            })),
            {
              headerName: t("Download"),
              field: "actions",
              sortable: false,
              filterable: false,
              hideable: false,
              width: 100,
              minWidth: 100,
              renderCell: ({ row }) => (
                <Stack pt={0.5} direction="row" alignItems="center" gap={1}>
                  <IconButton
                    onClick={() => {
                      const a = document.createElement("a");
                      a.href = `${SDS_FILE_BASE_URL}/${row.fileName}`;
                      a.download = row.fileName as string;
                      a.target = "_blank";
                      document.body.appendChild(a);
                      a.click();
                      document.body.removeChild(a);
                    }}
                    sx={{
                      color: "primary.main",
                    }}
                  >
                    <DownloadRounded />
                  </IconButton>
                </Stack>
              ),
            },
          ]}
          disableColumnMenu
          disableAutosize
          disableColumnFilter
          disableColumnSelector
          disableColumnSorting
          disableDensitySelector
          disableEval
          disableMultipleRowSelection
          disableRowSelectionOnClick
          disableVirtualization
          rowSelection={false}
          disableColumnResize
          sx={{
            " .MuiDataGrid-toolbar": {
              bgcolor: "secondary.light",
            },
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
            " .MuiTablePagination-displayedRows": {
              ml: "auto !important",
            },
            " .MuiTablePagination-toolbar": {
              display: "flex !important",
              justifyContent: "space-between !important",
            },
          }}
        />
      </Stack>
    </Container>
  );
};

export default SDSCatalog;
