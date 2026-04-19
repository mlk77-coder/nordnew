import { ThemeProvider } from "@mui/material";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter as Router } from "react-router-dom";
import { GoogleOAuthProvider } from "@react-oauth/google";
import App from "./App.tsx";
import "./i18n.ts";
import "./index.css";
import { AlertProvider } from "./providers/AlertProvider.tsx";
import { AIFormAssistProvider } from "./context/AIFormAssistContext.tsx";
import { TokenProvider } from "./providers/TokenProvider.tsx";
import { TriggersProvider } from "./providers/TriggersProvider.tsx";
import theme from "./theme.ts";

/** Must match backend `GOOGLE_CLIENT_ID` (same OAuth Web client in Google Cloud Console). */
const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? "";

const appInner = (
  <Router>
    <ThemeProvider theme={theme}>
      <TokenProvider>
        <AlertProvider>
          <AIFormAssistProvider>
            <TriggersProvider>
              <App />
            </TriggersProvider>
          </AIFormAssistProvider>
        </AlertProvider>
      </TokenProvider>
    </ThemeProvider>
  </Router>
);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {GOOGLE_CLIENT_ID ? (
      <GoogleOAuthProvider clientId={GOOGLE_CLIENT_ID}>{appInner}</GoogleOAuthProvider>
    ) : (
      appInner
    )}
  </StrictMode>,
);

if (!GOOGLE_CLIENT_ID && import.meta.env.DEV) {
  console.warn(
    "[NordSafe] VITE_GOOGLE_CLIENT_ID is unset — add it to frontend/.env (same value as backend GOOGLE_CLIENT_ID). Google Sign-In will be hidden on Login.",
  );
}
