import { Box } from "@mui/material";
import { API_BASE_URL } from "../API_URL";

const MICROSOFT_LOGIN_HREF = `${API_BASE_URL.replace("/api", "")}/api/auth/microsoft/login`;

/**
 * Server-side OAuth redirect (same flow as Login page Microsoft link).
 * No MSAL — avoids duplicate client config and matches backend /api/auth/microsoft/* routes.
 */
const MicrosoftLoginButton = () => {
  return (
    <Box
      component="a"
      href={MICROSOFT_LOGIN_HREF}
      sx={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        textDecoration: "none",
        padding: "10px 22px",
        border: "1px solid #2F2F2F",
        borderRadius: "4px",
        color: "#2F2F2F",
        fontSize: "15px",
        fontWeight: 500,
        textTransform: "none",
        cursor: "pointer",
        transition: "all 0.2s",
        "&:hover": {
          bgcolor: "rgba(0, 0, 0, 0.04)",
        },
      }}
    >
      <Box
        component="img"
        src="https://learn.microsoft.com/en-us/entra/identity-platform/media/howto-add-branding-in-apps/ms-symbollockup_mssymbol_19.svg"
        alt="Microsoft"
        sx={{ width: 20, height: 20, mr: 1 }}
      />
      Sign in with Microsoft
    </Box>
  );
};

export default MicrosoftLoginButton;
