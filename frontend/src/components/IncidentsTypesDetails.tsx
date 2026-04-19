import { Box, Collapse, Typography } from "@mui/material";
import { useState } from "react";

const list = [
  <>
    <b>Near Miss:</b> An unplanned event that had the potential to cause injury,
    damage, or loss but did not occur.
  </>,
  <>
    <b>First Aid:</b> A work-related injury requiring only basic on-site
    treatment and no licensed medical intervention.
  </>,
  <>
    <b>Lost Time Injury (LTI):</b> A work-related injury resulting in at least
    one full shift/day of absence or permanent disability.
  </>,
  <>
    <b>Equipment Damage:</b> Harm or malfunction to machinery, tools, or
    equipment as a result of an incident.
  </>,
  <>
    <b>Environmental Spill:</b> The accidental release of substances with actual
    or potential negative environmental impact.
  </>,
  <>
    <b>Property Damage:</b> Accidental damage to company or third-party assets,
    excluding environmental harm.
  </>,
];

const IncidentsTypesDetails = () => {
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
        {open ? "Hide" : "Show"} more details
      </Typography>
      <Collapse
        in={open}
        component="ul"
        sx={{
          pl: 2,
        }}
      >
        {list.map((item) => (
          <Typography
            key={`${item}`}
            component="li"
            fontSize={12}
            sx={{
              color: "secondary.main",
              b: {
                fontSize: 14,
                color: "primary.main",
              },
            }}
          >
            {item}
          </Typography>
        ))}
      </Collapse>
    </Box>
  );
};

export default IncidentsTypesDetails;
