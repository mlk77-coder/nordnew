import { useEffect, useRef } from "react";
import { useNavigate, useSearchParams } from "react-router-dom";
import { Stack, Typography, CircularProgress } from "@mui/material";
import { useToken } from "../context/TokenContext";
import { API_BASE_URL } from "../API_URL";

function parseJwtPayload(t: string): { role?: string } {
  try {
    const part = t.split(".")[1];
    const b64 = part.replace(/-/g, "+").replace(/_/g, "/");
    return JSON.parse(atob(b64));
  } catch {
    return {};
  }
}

const MicrosoftCallback = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { setToken, setActiveProject } = useToken();
  const done = useRef(false);

  useEffect(() => {
    const run = async () => {
      const token = searchParams.get("token");
      const projectStr = searchParams.get("project");
      const error = searchParams.get("error");

      if (error) {
        console.error("❌ Microsoft auth error:", error);
        navigate("/auth/login?error=" + encodeURIComponent(error));
        return;
      }

      if (!token) {
        console.error("❌ No token received");
        navigate("/auth/login?error=no_token");
        return;
      }

      if (done.current) return;
      done.current = true;

      console.log("✅ Received token from Microsoft auth");
      setToken(token);

      if (projectStr) {
        try {
          const project = JSON.parse(projectStr);
          setActiveProject(project);
        } catch (e) {
          console.error("Failed to parse project:", e);
        }
      }

      const payload = parseJwtPayload(token);
      if (payload.role === "admin") {
        const headers = { Authorization: `Bearer ${token}` };
        const check = async () => {
          const r = await fetch(`${API_BASE_URL}/companies/sharepoint/status`, { headers });
          const d = await r.json();
          return d as { needsSharepointConfig?: boolean };
        };
        let d = await check();
        if (d.needsSharepointConfig) {
          await new Promise((res) => setTimeout(res, 4000));
          d = await check();
        }
        if (d.needsSharepointConfig) {
          navigate("/company-settings/sharepoint");
          return;
        }
      }

      navigate("/");
    };

    run();
  }, [searchParams, navigate, setToken, setActiveProject]);

  return (
    <Stack
      minHeight="100vh"
      width={1}
      alignItems="center"
      justifyContent="center"
      sx={{
        backgroundImage:
          "linear-gradient(180deg, rgba(23, 46, 78, 0.8) 2.9%, rgba(23, 46, 78, 0.4) 100%), url(/login-bg.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <Stack alignItems="center" spacing={3}>
        <CircularProgress size={60} sx={{ color: "white" }} />
        <Typography variant="h5" color="white">
          Completing Microsoft Sign-In...
        </Typography>
        <Typography variant="body2" color="white">
          Please wait while we log you in.
        </Typography>
      </Stack>
    </Stack>
  );
};

export default MicrosoftCallback;
