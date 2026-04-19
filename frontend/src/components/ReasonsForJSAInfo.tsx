import {
  Bolt,
  Build,
  Error,
  Height,
  LocalFireDepartment,
  LocalShipping,
  PanTool,
  Science,
  Warning,
  Waves,
} from "@mui/icons-material";
import {
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Typography,
} from "@mui/material";
import RiskRatingScoreExplained from "./RiskRatingScoreExplained";

const ReasonsForJSAInfo = () => {
  const hazards = [
    { icon: LocalShipping, meaning: "Hit by moving vehicle" },
    { icon: Warning, meaning: "Severe injury" },
    { icon: Bolt, meaning: "Electrical hazard" },
    { icon: LocalFireDepartment, meaning: "Hot work & welding" },
    { icon: Build, meaning: "Heavy machinery" },
    { icon: Height, meaning: "Working at height" },
    { icon: Waves, meaning: "Confined space / drowning" },
    { icon: PanTool, meaning: "Handling infectious materials" },
    { icon: Error, meaning: "Falling object" },
    { icon: Science, meaning: "Chemical exposure" },
  ];

  return (
    <>
      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow sx={{ bgcolor: "#1e293b" }}>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Symbol
              </TableCell>
              <TableCell sx={{ color: "white", fontWeight: 600 }}>
                Meaning
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {hazards.map((hazard, index) => (
              <TableRow
                key={index}
                sx={{
                  "&:hover": { bgcolor: "#f9fafb" },
                  transition: "background-color 0.2s",
                }}
              >
                <TableCell>
                  <hazard.icon sx={{ color: "#334155" }} />
                </TableCell>
                <TableCell sx={{ color: "#334155" }}>
                  {hazard.meaning}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
      <Typography
        variant="h5"
        fontWeight={700}
        color="primary.main"
        mt={3}
        mb={1}
      >
        Risk Assessment Matrix
      </Typography>
      <RiskRatingScoreExplained />
    </>
  );
};

export default ReasonsForJSAInfo;
