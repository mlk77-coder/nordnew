import { EditRounded, RemoveRedEyeRounded } from "@mui/icons-material";
import { IconButton, Stack, Tooltip, Typography } from "@mui/material";
import { DataGrid, GridColDef, GridRow } from "@mui/x-data-grid";
import { useCallback, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useNavigate } from "react-router-dom";
import { API_BASE_URL, UPLOADS_FILE_BASE_URL } from "../API_URL";
import { useAlert } from "../context/AlertContext";
import { useToken } from "../context/TokenContext";
import { useTriggers } from "../context/TriggersContext";
import { useGetLink } from "../hooks/useGetLink";
import { Action, Input, Option } from "../types/Sidebar";
import { flattenInputs } from "../utils/functions";

const List = () => {
  const { t } = useTranslation();
  const link = useGetLink();
  const [data, setData] = useState<{ [key: string]: string }[]>([]);
  const { token, activeProject, decodedToken, isExpired } = useToken();
  const [loading, setLoading] = useState<boolean>(true);
  const { closeAlert, showAlert } = useAlert();
  const navigate = useNavigate();
  const { reloadTrigger, setReloadTrigger } = useTriggers();
  const editPermissions = ["admin", "super-admin"];
  const [users, setUsers] = useState<Option[]>([]);

  useEffect(() => {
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
      setUsers(
        data.map((item: { [key: string]: string }) => ({
          label: item.fullname,
          value: item.id,
        })),
      );
    })();
  }, [token, activeProject]);

  const getData = useCallback(async () => {
    if (!link || (!link.columns && !link.inputs)) return;
    const API_ROUTE = link.href?.replace(
      /\/list|\/safety-tools\/checklists|\//gi,
      "",
    );
    let endpoint = `reports?type=${API_ROUTE}&projectId=${activeProject?.id}&list`;

    if (link.endpoint) {
      endpoint = link.endpoint + `?projectId=${activeProject?.id}&list`;
      if (link.endpoint.includes("safety-tools"))
        endpoint = `${link.endpoint}&projectId=${activeProject?.id}&list`;
    }

    setLoading(true);

    const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
      method: "GET",
      headers: {
        Authorization: `Bearer ${token}`,
      },
    });
    const data = await res.json();
    setLoading(false);
    if (res.ok) setData(data);
  }, [link, token, activeProject]);

  useEffect(() => {
    getData();
  }, [getData]);

  const columns = useMemo(() => {
    const c =
      link?.columns?.map((column) => ({
        headerName:
          typeof column.headerName === "string"
            ? t(column.headerName)
            : t(
                column.field
                  .split("")
                  .map((char, index) => {
                    if (index === 0) return char.toUpperCase();
                    if (char === " ") return " ";
                    return char.toLowerCase();
                  })
                  .join(""),
              ),
        minWidth: 150,
        flex: 1,
        ...column,
      })) || [];
    if (!link?.inputs) {
      if (link?.columns) return c;
      return [];
    }

    return [
      ...c,
      ...flattenInputs(link.inputs as Input[], true).map(
        (input) =>
          ({
            headerName:
              typeof input.label === "string" ? t(input.label) : input.label,
            field: input.name,
            minWidth: 150,
            flex: 1,
            renderCell: (params) => {
              if (input.type == "file")
                return (
                  <Link
                    to={UPLOADS_FILE_BASE_URL + "/" + params.value}
                    target="_blank"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    {params.value}
                  </Link>
                );
              if (input.type == "user-select" && users) {
                if (params.value?.includes(","))
                  return params.value
                    .split(",")
                    .map(
                      (id: string) =>
                        users.find((user) => user.value == id)?.label,
                    )
                    .join(", ");

                return users.find((user) => user.value == params.value)?.label;
              }
            },
          }) as GridColDef,
      ),
    ];
  }, [link?.columns, link?.inputs, t, users]);

  useEffect(() => {
    if (!reloadTrigger) return;
    setReloadTrigger(false);
    getData();
  }, [reloadTrigger, setReloadTrigger, getData]);

  if (!link || (!link.columns && !link.inputs))
    return <Typography>Something went wrong</Typography>;

  return (
    <>
      <Stack
        sx={{
          width: 1,
          minHeight: loading || !data.length ? 400 : 0,
          div: {
            border: "none !important",
          },
        }}
      >
        <DataGrid
          onRowClick={(params) => {
            if (link.viewLink) navigate(link.viewLink(params.id));
          }}
          loading={loading}
          rows={data.map((row) => {
            const newRow: { [key: string]: string } = {};
            for (const key in row) {
              if (Object.prototype.hasOwnProperty.call(row, key)) {
                if (row[key] == null) {
                  newRow[key] = "-";
                  continue;
                }
                newRow[key] = `${row[key]}`.replace(/_/g, " ");
              }
            }
            return newRow;
          })}
          columns={
            (link.actions &&
              link.actions.filter((action) =>
                action.permissions
                  ? action.permissions?.includes(decodedToken.role)
                  : true,
              )?.length) ||
            (link.editLink && editPermissions.includes(decodedToken.role)) ||
            link.viewLink
              ? [
                  ...columns,
                  {
                    headerName: t("Actions"),
                    field: "actions",
                    sortable: false,
                    filterable: false,
                    hideable: false,
                    width:
                      (link.editLink ? 50 : 0) +
                      (link.viewLink ? 50 : 0) +
                      (link.actions ? link.actions.length * 40 : 0) +
                      20,
                    minWidth: 100,
                    renderCell: ({ row }) => (
                      <Stack
                        pt={0.5}
                        direction="row"
                        alignItems="center"
                        gap={1}
                      >
                        {[
                          ...(link.actions || []),
                          ...[
                            link.editLink &&
                            editPermissions.includes(decodedToken.role) &&
                            !isExpired
                              ? ({
                                  color: "blue",
                                  icon: <EditRounded />,
                                  onClick: ({ row, event }) => {
                                    if (link.editLink) {
                                      navigate(link.editLink(row.id));
                                      event.stopPropagation();
                                    }
                                  },
                                } as Action)
                              : null,
                          ],
                          ...[
                            link.viewLink
                              ? ({
                                  color: "green",
                                  icon: <RemoveRedEyeRounded />,
                                  onClick: ({ row }) => {
                                    if (link.viewLink)
                                      navigate(link.viewLink(row.id));
                                  },
                                } as Action)
                              : null,
                          ],
                        ]
                          .filter((item) => item)
                          // @ts-expect-error 123
                          .map(({ onClick, icon, color }, i) => (
                            <IconButton
                              key={i}
                              onClick={(event) =>
                                onClick({
                                  row,
                                  token,
                                  reloadData: getData,
                                  showAlert,
                                  closeAlert,
                                  activeProject,
                                  event,
                                })
                              }
                              sx={{
                                color,
                              }}
                            >
                              {icon}
                            </IconButton>
                          ))}
                      </Stack>
                    ),
                  },
                ]
              : columns
          }
          showToolbar
          localeText={{
            toolbarExportCSV: t("Export to excel"),
          }}
          slotProps={{
            toolbar: {
              printOptions: { disableToolbarButton: true },
            },
          }}
          slots={{
            row: (props) => (
              <Tooltip
                followCursor
                title={link.viewLink ? t("Click to view") : ""}
              >
                <GridRow {...props} />
              </Tooltip>
            ),
          }}
          disableColumnMenu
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
          {...link?.dataGridCustomProps}
        />
      </Stack>
    </>
  );
};

export default List;
