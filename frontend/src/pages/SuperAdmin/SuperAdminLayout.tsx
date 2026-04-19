import { Box, Drawer, List, ListItemButton, ListItemText, Typography } from "@mui/material";
import { NavLink, Outlet } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { useToken } from "../../context/TokenContext";

const drawerWidth = 260;
const NAVY = "#172E4E";
const GREEN = "#36D399";

const SuperAdminLayout = () => {
  const { t } = useTranslation();
  const { decodedToken } = useToken();
  const links = [
    { to: "/super-admin/dashboard", label: t("superAdmin.nav_dashboard") },
    { to: "/super-admin/companies", label: t("superAdmin.nav_companies") },
    { to: "/super-admin/requests", label: t("superAdmin.nav_requests") },
    { to: "/super-admin/analytics", label: t("superAdmin.nav_analytics") },
  ];

  return (
    <Box sx={{ display: "flex", minHeight: "100vh" }}>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          "& .MuiDrawer-paper": {
            width: drawerWidth,
            boxSizing: "border-box",
            bgcolor: NAVY,
            color: "#fff",
            borderRight: "1px solid rgba(255,255,255,0.08)",
          },
        }}
      >
        <Box sx={{ p: 2, borderBottom: "1px solid rgba(255,255,255,0.1)" }}>
          <Typography fontWeight={800} sx={{ color: GREEN }} variant="h6">
            NordSafe EHS
          </Typography>
          <Typography variant="caption" sx={{ opacity: 0.85, display: "block", mt: 0.5 }}>
            {t("superAdmin.title")}
          </Typography>
          <Typography variant="body2" sx={{ mt: 1, fontWeight: 600 }}>
            {decodedToken.fullname}
          </Typography>
        </Box>
        <List sx={{ pt: 1 }}>
          {links.map((l) => (
            <ListItemButton
              key={l.to}
              component={NavLink}
              to={l.to}
              sx={{
                color: "#e2e8f0",
                "&.active": {
                  bgcolor: "rgba(54,211,153,0.18)",
                  borderLeft: `3px solid ${GREEN}`,
                },
              }}
            >
              <ListItemText primary={l.label} />
            </ListItemButton>
          ))}
        </List>
      </Drawer>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 3 },
          bgcolor: "#f1f5f9",
          minHeight: "100vh",
        }}
      >
        <Outlet />
      </Box>
    </Box>
  );
};

export default SuperAdminLayout;
