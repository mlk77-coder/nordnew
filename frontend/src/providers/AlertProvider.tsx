import { Alert, Stack } from "@mui/material";
import { ReactNode, useState } from "react";
import { AlertContext, AlertType } from "../context/AlertContext";

export const AlertProvider = ({ children }: { children: ReactNode }) => {
  const [message, setMessage] = useState("");
  const [severity, setSeverity] = useState<AlertType>("error");
  const [open, setOpen] = useState(false);
  let timeoutRef: ReturnType<typeof setTimeout>;

  const showAlert = (
    msg: string,
    type: AlertType = "error",
    duration: number = 3000,
    afterClose?: () => void,
  ) => {
    setMessage(msg);
    setSeverity(type);
    setOpen(true);
    timeoutRef = setTimeout(() => {
      setOpen(false);
      afterClose?.();
    }, duration);
  };

  const closeAlert = () => {
    clearTimeout(timeoutRef);
    setOpen(false);
  };

  return (
    <AlertContext.Provider value={{ showAlert, closeAlert }}>
      {children}
      <Stack
        sx={{
          position: "fixed",
          top: 20,
          right: 20,
          zIndex: 5000,
          maxWidth: 500,
          transition: "0.25s ease-out",
          transform: open ? "translateX(0)" : "translateX(150%)",
        }}
      >
        <Alert severity={severity}>{message}</Alert>
      </Stack>
    </AlertContext.Provider>
  );
};
