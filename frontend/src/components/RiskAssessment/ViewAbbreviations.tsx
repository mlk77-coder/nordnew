import { Stack } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { FormType } from "../../types/Form";
import RiskRatingScoreExplained from "../RiskRatingScoreExplained";

const ViewAbbreviations = ({ form }: { form: FormType }) => {
  return (
    <>
      <Stack width={1}>
        <Stack width={1} mb={2}>
          <DataGrid
            rows={(form?.abbreviations as FormType[]) || []}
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
        <RiskRatingScoreExplained />
      </Stack>
    </>
  );
};

export default ViewAbbreviations;
