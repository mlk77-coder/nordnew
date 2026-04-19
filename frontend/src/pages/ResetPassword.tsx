import { Alert, Box, Button, Collapse, Stack, Typography } from "@mui/material";
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { API_BASE_URL } from "../API_URL";
import InputField from "../components/InputField";
import { FormType } from "../types/Form";

const ResetPassword = () => {
  const navigate = useNavigate();
  const { token } = useParams<{ token: string }>();
  const [form, setForm] = useState<FormType>({
    password: "",
    confirmPassword: "",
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

    const res = await fetch(API_BASE_URL + `/users/reset-password/${token}`, {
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
    setTimeout(() => {
      navigate("/auth/login");
    }, 2000);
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
          Reset Password
        </Typography>
        <Typography variant="body2" color="text.secondary" mb={2}>
          Please enter your new password.
        </Typography>
        <InputField
          form={form}
          setForm={setForm}
          input={{
            label: "New Password",
            name: "password",
            height: "medium",
            type: "password",
          }}
        />
        <Box mt={2} />
        <InputField
          form={form}
          setForm={setForm}
          input={{
            label: "Confirm Password",
            name: "confirmPassword",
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
          Remember your password? <Link to="/auth/login">Login</Link>
        </Typography>
        <Button
          loading={loading}
          variant="contained"
          sx={{ mt: 1, cursor: loading ? "not-allowed" : "pointer" }}
          size="large"
          onClick={handleSubmit}
        >
          Reset Password
        </Button>
      </Stack>
    </Stack>
  );
};

export default ResetPassword;
