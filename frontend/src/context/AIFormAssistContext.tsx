import { Snackbar, Alert } from "@mui/material";
import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useState,
  ReactNode,
} from "react";

type AIFormAssistContextValue = {
  isFieldHighlighted: (fieldName: string) => boolean;
  showAiBadge: (fieldName: string) => boolean;
  notifySuggestionsApplied: (fieldNames: string[]) => void;
};

const AIFormAssistContext = createContext<AIFormAssistContextValue | null>(
  null,
);

export function useAIFormAssist() {
  return useContext(AIFormAssistContext);
}

export function AIFormAssistProvider({ children }: { children: ReactNode }) {
  const [highlighted, setHighlighted] = useState<Record<string, boolean>>({});
  const [badges, setBadges] = useState<Record<string, boolean>>({});
  const [snackbarOpen, setSnackbarOpen] = useState(false);

  const notifySuggestionsApplied = useCallback((fieldNames: string[]) => {
    setSnackbarOpen(true);
    if (!fieldNames.length) return;
    setHighlighted((prev) => {
      const next = { ...prev };
      fieldNames.forEach((k) => {
        next[k] = true;
      });
      return next;
    });
    setBadges((prev) => {
      const next = { ...prev };
      fieldNames.forEach((k) => {
        next[k] = true;
      });
      return next;
    });
    window.setTimeout(() => {
      setHighlighted((prev) => {
        const next = { ...prev };
        fieldNames.forEach((k) => {
          delete next[k];
        });
        return next;
      });
    }, 3000);
    window.setTimeout(() => {
      setBadges((prev) => {
        const next = { ...prev };
        fieldNames.forEach((k) => {
          delete next[k];
        });
        return next;
      });
    }, 5000);
  }, []);

  const value = useMemo<AIFormAssistContextValue>(
    () => ({
      isFieldHighlighted: (fieldName: string) => !!highlighted[fieldName],
      showAiBadge: (fieldName: string) => !!badges[fieldName],
      notifySuggestionsApplied,
    }),
    [highlighted, badges, notifySuggestionsApplied],
  );

  return (
    <AIFormAssistContext.Provider value={value}>
      {children}
      <Snackbar
        open={snackbarOpen}
        autoHideDuration={5000}
        onClose={() => setSnackbarOpen(false)}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbarOpen(false)}
          severity="success"
          sx={{
            width: "100%",
            bgcolor: "#36D399",
            color: "#172E4E",
            "& .MuiAlert-icon": { color: "#172E4E" },
          }}
        >
          AI suggestions applied! Please review and adjust as needed.
        </Alert>
      </Snackbar>
    </AIFormAssistContext.Provider>
  );
}
