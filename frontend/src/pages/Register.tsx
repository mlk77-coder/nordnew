import {
  Alert,
  Box,
  Button,
  Checkbox,
  Collapse,
  Divider,
  FormControlLabel,
  Grid2,
  Stack,
  Typography,
} from "@mui/material";
import { FormEvent, useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GoogleLogin } from "@react-oauth/google";
import { API_BASE_URL } from "../API_URL";
import InputField from "../components/InputField";
import { registerInputs } from "../data/RegisterInputs";
import { FormType } from "../types/Form";

const HAS_GOOGLE = Boolean(import.meta.env.VITE_GOOGLE_CLIENT_ID);

const Register = () => {
  const navigate = useNavigate();
  const [form, setForm] = useState<FormType>({});
  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState<"error" | "success">("error");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState(0);
  const [policyAccepted, setPolicyAccepted] = useState(false);

  useEffect(() => {
    if (!form.orgNumber || form.country != "NO") return;
    (async () => {
      const res = await fetch(API_BASE_URL + "/companies/company-name", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          orgNumber: form.orgNumber,
        }),
      });

      const data = await res.json();

      setForm((prev) => ({
        ...prev,
        phoneNumber: data.phoneNumber,
        email: data.email,
        name: data.name,
      }));
    })();
  }, [form.orgNumber, form.country]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!policyAccepted)
      return (setOpen(true), setMessage("Please accept the privacy policy"));
    setSeverity("error");
    setOpen(false);
    setMessage("");
    setLoading(true);

    const res = await fetch(API_BASE_URL + "/users/register", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        ...form,
      }),
    });
    const data = await res.json();
    setLoading(false);
    setOpen(true);
    setMessage(data.message);
    if (!res.ok) return;
    setSeverity("success");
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
      // Store token in localStorage
      localStorage.setItem("token", data.token);
      if (data.activeProject) {
        localStorage.setItem("activeProject", JSON.stringify(data.activeProject));
      }
      
      setTimeout(() => {
        navigate("/");
        window.location.reload();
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
      sx={{
        backgroundImage:
          "linear-gradient(180deg, rgba(23, 46, 78, 0.8) 2.9%, rgba(23, 46, 78, 0.4) 100%), url(/login-bg.jpg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed",
        minHeight: "100vh",
        img: {
          objectFit: "cover",
          objectPosition: "left",
        },
      }}
      py={5}
      px={2}
      alignItems="center"
      justifyContent="center"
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
        maxWidth={900}
        borderRadius={1}
        bgcolor="secondary.light"
        boxShadow={3}
        p={3}
      >
        <Typography variant="h5" color="primary.main" fontWeight={600}>
          Register your company
        </Typography>
        <Typography variant="body2" mb={2}>
          Please fill in the fields below to register your company.
        </Typography>
        {registerInputs?.map((inputs, i) => (
          <Stack key={i} sx={{ display: step == i ? "block" : "none" }}>
            <Grid2 container spacing={2}>
              {inputs.map((input) => (
                <InputField
                  key={input.name}
                  input={{ ...input }}
                  form={form}
                  setForm={setForm}
                />
              ))}
            </Grid2>
          </Stack>
        ))}
        <Collapse in={open}>
          <Alert variant="filled" sx={{ mt: 2 }} severity={severity}>
            {message}
          </Alert>
        </Collapse>
        <Stack mt={2}>
          {step == registerInputs.length - 1 ? (
            <>
              <FormControlLabel
                control={
                  <Checkbox
                    checked={policyAccepted}
                    onChange={(_, checked) => {
                      setPolicyAccepted(checked);
                    }}
                  />
                }
                label={
                  <Typography
                    variant="body2"
                    sx={{ a: { color: "primary.main" } }}
                  >
                    I agree to the{" "}
                    <Link
                      to="https://nordsafe-ehs.com/privacy-policy"
                      target="_blank"
                    >
                      Privacy Policy
                    </Link>
                  </Typography>
                }
              />
              <Button
                size="large"
                loading={loading}
                variant="contained"
                fullWidth
                onClick={handleSubmit}
              >
                Submit
              </Button>

              <Divider sx={{ my: 3 }}>OR REGISTER WITH</Divider>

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
                    text="signup_with"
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
                  Sign up with Microsoft
                </Box>
              </Box>
            </>
          ) : (
            <Button
              size="large"
              loading={loading}
              variant="contained"
              fullWidth
              onClick={() => setStep(step + 1)}
            >
              Next
            </Button>
          )}
          {step > 0 && (
            <Button
              size="small"
              loading={loading}
              variant="text"
              onClick={() => setStep(step - 1)}
              sx={{ mt: 2, ml: "auto" }}
            >
              Back
            </Button>
          )}
        </Stack>
        <Typography
          fontSize={12}
          mt={2}
          sx={{
            a: {
              color: "secondary.dark",
            },
          }}
        >
          Already have an account? <Link to="/auth/login">Login</Link>
        </Typography>
      </Stack>
    </Stack>
  );
};

export default Register;
