import { Alert, Box, Button, Collapse, Divider, Stack, Typography } from "@mui/material";
import { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { API_BASE_URL } from "../API_URL";
import InputField from "../components/InputField";
import { useToken } from "../context/TokenContext";
import { FormType } from "../types/Form";

const HAS_GOOGLE = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);

const Login = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormType>({
    email: "",
    password: "",
  });
  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState<"error" | "success">("error");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const { setToken, setActiveProject } = useToken();

  // Check for errors from URL params
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const error = params.get("error");
    if (error) {
      setOpen(true);
      setSeverity("error");
      setMessage(decodeURIComponent(error));
    }
  }, []);

  const handleSubmit = async () => {
    setLoading(true);
    setSeverity("error");
    setOpen(false);
    setMessage("");

    const res = await fetch(API_BASE_URL + "/users/login", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(form),
    });
    const data = await res.json();
    setOpen(true);
    setLoading(false);
    setMessage(data.message);
    if (!res.ok) return;
    setSeverity("success");
    setToken(data.token);
    setActiveProject(data.activeProject);
    setTimeout(() => {
      navigate("/");
    }, 1000);
  };

  const handleGoogleSuccess = async (credentialResponse: any) => {
    try {
      setLoading(true);
      setSeverity("error");
      setOpen(false);
      setMessage("");

      const res = await fetch(API_BASE_URL + "/users/google-auth", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ credential: credentialResponse.credential }),
      });

      const data = await res.json();
      setOpen(true);
      setLoading(false);
      setMessage(data.message);

      if (!res.ok) {
        setSeverity("error");
        return;
      }

      setSeverity("success");
      setToken(data.token);
      setActiveProject(data.activeProject);
      setTimeout(() => {
        navigate("/");
      }, 1000);
    } catch (error) {
      setOpen(true);
      setLoading(false);
      setSeverity("error");
      setMessage("Failed to authenticate with Google");
    }
  };

  const handleGoogleError = () => {
    setOpen(true);
    setSeverity("error");
    setMessage("Google Sign-In failed");
  };

  return (
    <Stack
      minHeight="100vh"
      width={1}
      p={2}
      alignItems="center"
      justifyContent="center"
      sx={{
        backgroundImage:
          "linear-gradient(180deg, rgba(23, 46, 78, 0.8) 2.9%, rgba(23, 46, 78, 0.4) 100%), url(/login-bg.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        img: {
          objectFit: "cover",
          objectPosition: "left",
        },
      }}
    >
      <Stack direction="row" alignItems="center">
        <img src="/logo-h.png" width={80} height={70} alt="dsf" />
        <Typography variant="h4" color="white" fontWeight={600}>
          NordSafe EHS
        </Typography>
      </Stack>
      <Typography
        sx={{
          color: "white",
          textAlign: "center",
          span: {
            color: "secondary.main",
          },
        }}
        fontWeight={600}
        mb={3}
        variant="h5"
      >
        Where Innovation Meets <span>Sustainability</span>
      </Typography>
      <Stack
        width={1}
        maxWidth={500}
        bgcolor="secondary.light"
        borderRadius={1}
        boxShadow={3}
        p={3}
      >
        <Typography variant="h5" fontWeight={600}>
          Welcome Back
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Please enter your credentials to access your account.
        </Typography>
        <InputField
          form={form}
          setForm={setForm}
          input={{
            label: "Email",
            name: "email",
            height: "medium",
          }}
        />
        <Box mt={2} />
        <InputField
          form={form}
          setForm={setForm}
          input={{
            label: "Password",
            name: "password",
            height: "medium",
            type: "password",
          }}
        />
        <Collapse in={open}>
          <Alert sx={{ mt: 2 }} variant="filled" severity={severity}>
            {message}
          </Alert>
        </Collapse>
        <Typography
          fontSize={12}
          mt={2}
          sx={{
            a: {
              color: "secondary.dark",
            },
          }}
        >
          Forget password? <Link to="/auth/forget-password">Reset</Link>
        </Typography>
        <Button
          loading={loading}
          variant="contained"
          sx={{ mt: 1, cursor: loading ? "not-allowed" : "pointer" }}
          size="large"
          onClick={handleSubmit}
        >
          Login
        </Button>

        <Divider sx={{ my: 3 }}>OR</Divider>

        <Box
          sx={{
            display: "flex",
            flexDirection: "column",
            gap: 2,
            px: 2,
            py: 1,
          }}
        >
          {HAS_GOOGLE && (
            <GoogleLogin
              onSuccess={handleGoogleSuccess}
              onError={handleGoogleError}
              useOneTap
              text="signin_with"
              shape="rectangular"
              size="large"
            />
          )}

          <Box
            component="a"
            href={`${API_BASE_URL.replace("/api", "")}/api/auth/microsoft/login`}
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
            <Box component="img" src="https://learn.microsoft.com/en-us/entra/identity-platform/media/howto-add-branding-in-apps/ms-symbollockup_mssymbol_19.svg" alt="Microsoft" sx={{ width: 20, height: 20, mr: 1 }} />
            Sign in with Microsoft
          </Box>
        </Box>

        <Typography
          fontSize={12}
          mt={3}
          sx={{
            a: {
              color: "secondary.dark",
            },
          }}
        >
          Don't have an account? <Link to="/auth/register">Register</Link>
        </Typography>
      </Stack>
    </Stack>
  );
};

export default Login;
