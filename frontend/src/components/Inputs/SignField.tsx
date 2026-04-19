import {
  DeleteRounded,
  EditOffRounded,
  EditRounded,
} from "@mui/icons-material";
import {
  Box,
  Grid2,
  IconButton,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { useEffect, useRef, useState } from "react";
import { UPLOADS_FILE_BASE_URL } from "../../API_URL";

const SignField = ({
  label,
  onChange,
  onClear,
  value,
}: {
  label: string;
  onChange: (files: FileList | string | null) => void;
  onClear: () => void;
  value: FileList | string;
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [isDrawing, setIsDrawing] = useState(false);
  const [context, setContext] = useState<CanvasRenderingContext2D | null>(null);
  const [isEdit, setIsEdit] = useState(false);
  const [oldSignature, setOldSignature] = useState<string | null>(null);

  useEffect(() => {
    if (typeof value == "string" && !oldSignature) {
      setOldSignature(value);
    }
  }, [value, oldSignature]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (canvas) {
      const ctx = canvas.getContext("2d");
      if (ctx) {
        ctx.strokeStyle = "#000000";
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.lineJoin = "round";
        setContext(ctx);
      }
    }
  }, [isEdit]);

  const getCoordinates = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    const rect = canvasRef.current?.getBoundingClientRect();
    if (!rect) return null;

    if ("touches" in e) {
      // Touch event
      const touch = e.touches[0];
      return {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top,
      };
    } else {
      // Mouse event
      return {
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
      };
    }
  };

  const startDrawing = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    if (!context) return;
    e.preventDefault();
    setIsDrawing(true);
    const coords = getCoordinates(e);
    if (coords) {
      context.beginPath();
      context.moveTo(coords.x, coords.y);
    }
  };

  const draw = (
    e:
      | React.MouseEvent<HTMLCanvasElement>
      | React.TouchEvent<HTMLCanvasElement>,
  ) => {
    if (!isDrawing || !context) return;
    e.preventDefault();
    const coords = getCoordinates(e);
    if (coords) {
      context.lineTo(coords.x, coords.y);
      context.stroke();
    }
  };

  const stopDrawing = () => {
    if (!context) return;
    if (!canvasRef.current) return;
    setIsDrawing(false);
    context.closePath();
    if (isDrawing)
      canvasRef.current.toBlob((blob) => {
        if (blob) {
          const file = new File([blob], `signature_${Date.now()}.png`, {
            type: "image/png",
          });
          const dataTransfer = new DataTransfer();
          dataTransfer.items.add(file);
          onChange(dataTransfer.files);
        }
      });
  };

  const handleClear = () => {
    if (!context || !canvasRef.current) return;
    context.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height);
    onClear();
  };

  return (
    <Grid2 size={{ xs: 12, md: 6 }}>
      <Stack>
        <Typography variant="subtitle1" fontWeight={500}>
          {label}
        </Typography>
        {typeof value == "string" && !isEdit ? (
          <Box
            sx={{
              position: "relative",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
              overflow: "hidden",
              bgcolor: "background.paper",
              mb: 2,
            }}
          >
            <Tooltip title="Edit signature" arrow>
              <IconButton
                size="small"
                onClick={() => {
                  setIsEdit(true);
                  onChange(null);
                }}
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  zIndex: 1,
                  bgcolor: "primary.main",
                  color: "white",
                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                }}
              >
                <EditRounded sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <img src={`${UPLOADS_FILE_BASE_URL}/${value}`} alt={label} />
          </Box>
        ) : (
          <Box
            sx={{
              position: "relative",
              border: "1px solid",
              borderColor: "divider",
              borderRadius: 1,
              overflow: "hidden",
              bgcolor: "background.paper",
              mb: 2,
            }}
          >
            {isEdit && (
              <Tooltip title="Stop editing signature" arrow>
                <IconButton
                  size="small"
                  onClick={() => {
                    setIsEdit(false);
                    onChange(oldSignature as string);
                  }}
                  sx={{
                    position: "absolute",
                    top: 8,
                    right: 40,
                    zIndex: 1,
                    bgcolor: "primary.main",
                    color: "white",
                    "&:hover": {
                      bgcolor: "primary.dark",
                    },
                  }}
                >
                  <EditOffRounded sx={{ fontSize: 18 }} />
                </IconButton>
              </Tooltip>
            )}
            <Tooltip title="Clear signature" arrow>
              <IconButton
                size="small"
                onClick={handleClear}
                sx={{
                  position: "absolute",
                  top: 8,
                  right: 8,
                  zIndex: 1,
                  bgcolor: "primary.main",
                  color: "white",
                  "&:hover": {
                    bgcolor: "primary.dark",
                  },
                }}
              >
                <DeleteRounded sx={{ fontSize: 18 }} />
              </IconButton>
            </Tooltip>
            <canvas
              ref={canvasRef}
              width={400}
              height={200}
              onMouseDown={startDrawing}
              onMouseMove={draw}
              onMouseUp={stopDrawing}
              onMouseLeave={stopDrawing}
              onTouchStart={startDrawing}
              onTouchMove={draw}
              onTouchEnd={stopDrawing}
              style={{
                display: "block",
                width: "100%",
                height: "200px",
                cursor: "crosshair",
                backgroundColor: "#ffffff",
                touchAction: "none",
              }}
            />
          </Box>
        )}
      </Stack>
    </Grid2>
  );
};

export default SignField;
