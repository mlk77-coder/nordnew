import { useEffect, useState } from "react";
import {
  Button,
  Checkbox,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  FormControlLabel,
  Stack,
  Typography,
} from "@mui/material";

export type AIConsentModalProps = {
  open: boolean;
  onClose: () => void;
  onAgree: () => void;
};

const AIConsentModal = ({ open, onClose, onAgree }: AIConsentModalProps) => {
  const [agreed, setAgreed] = useState(false);

  useEffect(() => {
    if (!open) setAgreed(false);
  }, [open]);

  return (
    <Dialog open={open} onClose={onClose} maxWidth="sm" fullWidth>
      <DialogTitle sx={{ color: "#172E4E", fontWeight: 700 }}>
        NordSafe EHS — AI Assistant
      </DialogTitle>
      <DialogContent>
        <Stack spacing={2}>
          <Typography variant="body2" color="text.secondary">
            By clicking Agree, you allow NordSafe EHS to read the description you
            entered to generate smart suggestions. Your text will be sent to an AI
            model and will not be stored by NordSafe EHS or the AI provider beyond
            this request. This consent is required each time you submit a new or
            edited description.
          </Typography>
          <FormControlLabel
            control={
              <Checkbox
                checked={agreed}
                onChange={(_, c) => setAgreed(c)}
                sx={{
                  color: "#172E4E",
                  "&.Mui-checked": { color: "#36D399" },
                }}
              />
            }
            label={
              <Typography variant="body2">
                I have read and agree to allow NordSafe EHS AI to analyze my
                description
              </Typography>
            }
          />
        </Stack>
      </DialogContent>
      <DialogActions sx={{ px: 3, pb: 2, gap: 1 }}>
        <Button
          variant="outlined"
          onClick={onClose}
          sx={{
            color: "#172E4E",
            borderColor: "rgba(23, 46, 78, 0.35)",
            "&:hover": { borderColor: "#172E4E", bgcolor: "rgba(23,46,78,0.04)" },
          }}
        >
          Cancel
        </Button>
        <Button
          variant="contained"
          disabled={!agreed}
          onClick={() => {
            onAgree();
            setAgreed(false);
          }}
          sx={{
            bgcolor: "#36D399",
            color: "#172E4E",
            "&:hover": { bgcolor: "#2ebd88" },
            "&.Mui-disabled": { bgcolor: "rgba(54,211,153,0.35)", color: "rgba(23,46,78,0.45)" },
          }}
        >
          Agree
        </Button>
      </DialogActions>
    </Dialog>
  );
};

export default AIConsentModal;
