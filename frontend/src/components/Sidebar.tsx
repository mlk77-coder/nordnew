import {
  AccessTimeRounded,
  BadgeRounded,
  CloseRounded,
  EventNoteRounded,
  PeopleRounded,
} from "@mui/icons-material";
import { Box, Divider, IconButton, Stack, Typography } from "@mui/material";
import { Dispatch, SetStateAction } from "react";
import { Link } from "react-router-dom";
import { links } from "../data/Sidebar";
import { useToken } from "../context/TokenContext";
import LinkButton from "./LinkButton";

const Sidebar = ({
  open,
  setOpen,
}: {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const { decodedToken } = useToken();

  return (
    <>
      <Box
        height={1}
        position="fixed"
        width={{ xs: 1, lg: 400 }}
        className="no-scroll"
        sx={{
          p: 3,
          overflowY: "scroll",
          overflowX: "hidden",
          zIndex: 100,
          transition: "0.25s",
          transform: {
            xs: open ? "" : "translateX(-100%)",
            lg: "translateX(0)",
          },
        }}
      >
        <Stack
          borderRadius={1}
          minHeight={1}
          width={1}
          px={2}
          bgcolor="#F0FFF8"
          pb={2}
          position="relative"
        >
          <IconButton
            sx={{
              position: "absolute",
              top: 10,
              right: 10,
              display: { lg: "none" },
            }}
            onClick={() => setOpen(false)}
          >
            <CloseRounded />
          </IconButton>
          <Stack
            component={Link}
            to="/"
            gap={1}
            alignItems="center"
            py={2}
            mx="auto"
            onClick={() => setOpen(false)}
            sx={{
              textDecoration: "none",
              color: "primary.main",
              img: {
                height: "unset",
                width: 1,
              },
            }}
          >
            <img src="/logo-h.png" alt="logo" />
          </Stack>
          <Stack direction="column" gap={1}>
            {links.map((link) => {
              return (
                <LinkButton
                  setOpen={setOpen}
                  key={`${link.text}`}
                  link={link}
                />
              );
            })}
            {decodedToken.role === "hr" && (
              <Stack spacing={0.5} sx={{ mt: 1, pt: 1, borderTop: "1px solid #e0e0e0" }}>
                <Stack
                  direction="row"
                  alignItems="center"
                  gap={1}
                  sx={{ px: 2, py: 0.5, color: "primary.main" }}
                >
                  <PeopleRounded sx={{ fontSize: 22 }} />
                  <Typography fontWeight={700} fontSize={14}>
                    HR Portal
                  </Typography>
                </Stack>
                <LinkButton
                  setOpen={setOpen}
                  link={{
                    text: "Employee Attendance",
                    href: "/employee-portal",
                    icon: <AccessTimeRounded />,
                    permissions: ["hr"],
                  }}
                />
                <LinkButton
                  setOpen={setOpen}
                  link={{
                    text: "Leave Requests",
                    href: "/employee-portal/leave-requests",
                    icon: <EventNoteRounded />,
                    permissions: ["hr"],
                  }}
                />
                <LinkButton
                  setOpen={setOpen}
                  link={{
                    text: "Employee Profiles",
                    href: "/employee-portal/profiles",
                    icon: <BadgeRounded />,
                    permissions: ["hr"],
                  }}
                />
              </Stack>
            )}
          </Stack>
          <Stack mb={5}></Stack>
          <Stack mt="auto" gap={1}>
            <Divider />
            {links
              .filter((link) => link.showOnBottomList)
              .map((link, i) => {
                return (
                  <LinkButton
                    setOpen={setOpen}
                    key={`${link.text}`}
                    link={{ ...link, hideOnSidebar: false }}
                    iconColor="secondary.main"
                    bgcolor={i ? "primary.main" : "white"}
                    color={i ? "white" : "primary.main"}
                  />
                );
              })}
          </Stack>
        </Stack>
      </Box>
      <Stack
        sx={{
          opacity: open ? 1 : 0,
          pointerEvents: open ? "all" : "none",
          position: "fixed",
          inset: 0,
          bgcolor: "#0002",
          zIndex: 99,
          transition: "0.25s",
          cursor: "pointer",
        }}
        onClick={() => setOpen(false)}
      ></Stack>
    </>
  );
};

export default Sidebar;
