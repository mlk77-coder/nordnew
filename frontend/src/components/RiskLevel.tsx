import { Box, Collapse, Stack, Typography } from "@mui/material";
import { useState } from "react";
import assessmentMatrix from "../assets/assessment-matrix.jpg";

const RiskLevel = () => {
  const [open, setOpen] = useState(false);

  return (
    <Box>
      <Typography
        onClick={() => setOpen(!open)}
        color="primary"
        fontSize={12}
        sx={{
          textDecoration: "underline",
          cursor: "pointer",
        }}
      >
        {open ? "Hide" : "Show"} risk assessment matrix
      </Typography>
      <Collapse in={open}>
        <Stack
          direction="row"
          alignItems="center"
          gap={2}
          sx={{
            pt: 1,
            img: {
              width: 0.5,
              borderLeft: "1px solid",
            },
          }}
        >
          <img src={assessmentMatrix} alt="" />
          <Typography
            width={0.5}
            fontSize={12}
            sx={{
              color: "secondary.main",
              b: {
                fontSize: 14,
                color: "primary.main",
              },
            }}
          >
            <b>Risk Rating Score Explained</b>
            <br />
            The Risk Rating Score is determined by evaluating two key elements:
            <br />
            • Severity: How serious the outcome would be if the hazard occurs
            (e.g., injuries, damage, or harm).
            <br />
            • Likelihood: The probability or chance of the hazard actually
            happening.
            <br />
            The formula used to calculate the risk is:
            <br />
            Risk Rating = Severity × Likelihood
            <br />
            Important: Each task or activity must be individually analyzed to
            assign an appropriate risk level.
          </Typography>
        </Stack>
      </Collapse>
    </Box>
  );
};

export default RiskLevel;
