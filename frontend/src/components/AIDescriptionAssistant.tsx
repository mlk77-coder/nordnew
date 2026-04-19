import { AutoAwesome } from "@mui/icons-material";
import { Button, CircularProgress, Stack } from "@mui/material";
import { useState } from "react";
import { API_BASE_URL } from "../API_URL";
import { useAlert } from "../context/AlertContext";
import { useToken } from "../context/TokenContext";
import AIConsentModal from "./AIConsentModal";
import AISuggestionsModal from "./AISuggestionsModal";

export type AIDescriptionAssistantProps = {
  description: string;
  moduleType: string;
  onSuggestions: (fields: Record<string, string>) => void;
  minLength?: number;
};

const AIDescriptionAssistant = ({
  description,
  moduleType,
  onSuggestions,
  minLength = 20,
}: AIDescriptionAssistantProps) => {
  const { token } = useToken();
  const { showAlert } = useAlert();
  const [consentOpen, setConsentOpen] = useState(false);
  const [suggestionsOpen, setSuggestionsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const [pendingSuggestions, setPendingSuggestions] = useState<Record<string, string>>({});

  const trimmed = description?.trim() || "";
  const disabled = trimmed.length < minLength;

  const runDescribe = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE_URL}/ai/describe`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ description: trimmed, moduleType }),
      });
      const data = await res.json();
      if (!res.ok) {
        console.error(data);
        showAlert(
          typeof data.message === "string"
            ? data.message
            : "Could not get AI suggestions.",
          "error",
        );
        return;
      }
      if (data.success && data.suggestions) {
        setPendingSuggestions(data.suggestions as Record<string, string>);
        setSuggestionsOpen(true);
      } else {
        showAlert("Could not get AI suggestions.", "error");
      }
    } catch (e) {
      console.error(e);
      showAlert("Could not get AI suggestions.", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleAcceptSuggestions = () => {
    onSuggestions(pendingSuggestions);
    setSuggestionsOpen(false);
    setPendingSuggestions({});
    showAlert("AI suggestions applied to form successfully!", "success");
  };

  const handleRejectSuggestions = () => {
    setSuggestionsOpen(false);
    setPendingSuggestions({});
    showAlert("AI suggestions rejected. Continue filling the form manually.");
  };

  return (
    <>
      <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1 }}>
        <Button
          type="button"
          variant="outlined"
          size="small"
          disabled={disabled || loading}
          onClick={() => setConsentOpen(true)}
          startIcon={
            loading ? (
              <CircularProgress size={16} sx={{ color: "#172E4E" }} />
            ) : (
              <AutoAwesome sx={{ fontSize: 18, color: "#36D399" }} />
            )
          }
          sx={{
            borderColor: "#172E4E",
            color: "#172E4E",
            textTransform: "none",
            "&:hover": {
              borderColor: "#36D399",
              bgcolor: "rgba(54,211,153,0.08)",
            },
            "&.Mui-disabled": {
              borderColor: "rgba(23,46,78,0.25)",
              color: "rgba(23,46,78,0.35)",
            },
          }}
        >
          ✨ AI Suggestions
        </Button>
      </Stack>
      
      <AIConsentModal
        open={consentOpen}
        onClose={() => setConsentOpen(false)}
        onAgree={async () => {
          setConsentOpen(false);
          await runDescribe();
        }}
      />
      
      <AISuggestionsModal
        open={suggestionsOpen}
        onClose={() => setSuggestionsOpen(false)}
        onAccept={handleAcceptSuggestions}
        onReject={handleRejectSuggestions}
        suggestions={pendingSuggestions}
        moduleType={moduleType}
      />
    </>
  );
};

export default AIDescriptionAssistant;
