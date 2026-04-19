import { Box, Skeleton, Stack } from "@mui/material";
import { ReactNode, useState } from "react";
import Header from "../components/Header";
import Sidebar from "../components/Sidebar";
import Title from "../components/Title";
import { useGetLink } from "../hooks/useGetLink";

const PanelLayout = ({ children }: { children: ReactNode }) => {
  const [open, setOpen] = useState(false);
  const link = useGetLink();

  return (
    <Stack
      direction="row"
      height="100vh"
      sx={{
        position: "relative",
      }}
    >
      <Box
        ml={{ xs: 0, lg: 40 }}
        mt={12}
        width={1}
        pr={3}
        pb={3}
        pl={{ xs: 3, lg: 0 }}
        className="scroll"
        sx={{
          overflowY: "scroll",
          overflowX: "hidden",
        }}
      >
        {link && <Title link={link} />}
        {link ? (
          children
        ) : (
          <Stack height="100vh" gap={2} width={1}>
            <Skeleton variant="rounded" width={400} height={30} />
            <Stack direction="row" gap={1}>
              <Skeleton variant="rounded" width="100%" height={50} />
              <Skeleton variant="rounded" width="100%" height={50} />
              <Skeleton variant="rounded" width="100%" height={50} />
            </Stack>
            <Skeleton variant="rounded" width={300} height={20} />
            <Skeleton variant="rounded" width="100%" height="100%" />
          </Stack>
        )}
      </Box>
      <Header setOpen={setOpen} />
      <Sidebar open={open} setOpen={setOpen} />
    </Stack>
  );
};

export default PanelLayout;
