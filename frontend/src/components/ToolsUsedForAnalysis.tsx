import { Typography } from "@mui/material";
import { Link } from "react-router-dom";

const filesMap = {
  five_whys: "NordSafe EHS – Five Whys Analysis Template.docx",
  fault_tree: "NordSafe EHS – Fault Tree Analysis Template.docx",
  fishbone: "NordSafe EHS – Fishbone Diagram (Ishikawa) Template.docx",
};

const ToolsUsedForAnalysis = ({
  type,
}: {
  type: "fishbone" | "five_whys" | "fault_tree";
}) => {
  return (
    <Typography
      component={Link}
      target="_blank"
      color="primary"
      fontSize={12}
      to={"/" + filesMap[type]}
      download={filesMap[type]}
    >
      Download the template
    </Typography>
  );
};

export default ToolsUsedForAnalysis;
