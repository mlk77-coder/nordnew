import { Alert, Button, Collapse, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../API_URL";
import InputField from "../components/InputField";
import { FormType } from "../types/Form";

const ForgetPassword = () => {
  const [form, setForm] = useState<FormType>({
    email: "",
  });
  const [open, setOpen] = useState(false);
  const [severity, setSeverity] = useState<"error" | "success">("error");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setLoading(true);
    setSeverity("error");
    setOpen(false);
    setMessage("");

    const res = await fetch(API_BASE_URL + "/users/request-password-reset", {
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
          Forget Password?
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Please enter your email to receive a password reset link.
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
          Remember your password? <Link to="/auth/login">Login</Link>
        </Typography>
        <Button
          loading={loading}
          variant="contained"
          sx={{ mt: 1, cursor: loading ? "not-allowed" : "pointer" }}
          size="large"
          onClick={handleSubmit}
        >
          Send
        </Button>
      </Stack>
    </Stack>
  );
};

export default ForgetPassword;
