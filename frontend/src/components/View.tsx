import {
  Button,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid2,
  IconButton,
  Radio,
  RadioGroup,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useParams } from "react-router-dom";
import { API_BASE_URL, UPLOADS_FILE_BASE_URL } from "../API_URL";
import { useAlert } from "../context/AlertContext";
import { useToken } from "../context/TokenContext";
import { useGetLink } from "../hooks/useGetLink";
import { FormType } from "../types/Form";
import { Input, Option } from "../types/Sidebar";
import { flattenInputs } from "../utils/functions";
import ViewField from "./ViewField";
import { PictureAsPdfRounded } from "@mui/icons-material";
import jsPDF from "jspdf";

type Statuses = "Open" | "In Progress" | "Closed";

const View = () => {
  const { t } = useTranslation();
  const link = useGetLink();
  const { token, decodedToken, activeProject } = useToken();
  const { id } = useParams();
  const [inputs, setInputs] = useState<Input[]>([]);
  const [viewForm, setViewForm] = useState<FormType>({});
  const [assignReport, setAssignReport] = useState<
    {
      status: Statuses;
      id: number;
      fullname: string;
    }[]
  >([]);
  const { pathname } = useLocation();
  const { closeAlert, showAlert } = useAlert();
  const [step, setStep] = useState(0);
  const [users, setUsers] = useState<Option[]>([]);
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(
        `${API_BASE_URL}/users?projectId=${activeProject?.id}`,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();
      setUsers(
        data.map((item: { [key: string]: string }) => ({
          label: item.fullname,
          value: item.id,
        })),
      );
    })();
  }, [token, activeProject]);

  useEffect(() => {
    if (!link) return;
    (async () => {
      const res = await fetch(
        `${API_BASE_URL}/${link?.endpoint || "reports"}/${id}`,
        {
          method: "GET",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      const data = await res.json();

      if (!res.ok) return;
      setViewForm(data.data);
      if (data.assignReport) {
        setAssignReport(data.assignReport);
      }
    })();
  }, [token, id, link]);

  useEffect(() => {
    if (!viewForm || !link?.inputs) return;
    const inputs: Input[] = [];
    const fi = flattenInputs(link.inputs as Input[]);

    for (const key in viewForm) {
      if (Object.prototype.hasOwnProperty.call(viewForm, key)) {
        const match = key.match(/--(\d+)/);
        if (match) {
          const tmpKey: string = key.replace(/--\d+/, "");
          const input = fi.find((input) => input.name == tmpKey);

          if (input && input.parent)
            inputs.push({
              ...input.parent,
              inputs: [
                ...(input.parent.inputs?.map((input) => ({
                  ...input,
                  name: `${input.name}--${match[1]}`,
                })) || []),
                {
                  label: "Status",
                  size: "full",
                  name: `status--${match[1]}`,
                },
              ],
              repeatNumber: parseInt(match[1]),
              deletable: true,
            });
        }
      }
    }

    // @ts-expect-error 111
    setInputs((prev) => [
      ...prev.map((input) => {
        return input.assignRepetitive
          ? {
              ...input,
              inputs: [
                ...(input.inputs || []),
                {
                  label: "Status",
                  name: `status`,
                  size: "full",
                },
              ],
            }
          : input;
      }),
      ...Array.from(
        new Map(inputs.map((item) => [item.repeatNumber, item])).values(),
      ),
    ]);
  }, [viewForm, link?.inputs]);

  useEffect(() => {
    if (link?.inputs) setInputs(link.inputs as Input[]);
  }, [pathname, link]);

  const handleUpdateStatus = async () => {
    if (!assignReport) return;
    closeAlert();
    const res = await fetch(`${API_BASE_URL}/reports/status`, {
      method: "PATCH",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(assignReport),
    });
    if (!res.ok) return;
    const data = await res.json();
    showAlert(data.message, res.ok ? "success" : "error");
  };

  const handleDownloadPDF = useCallback(async () => {
    if (!link) return;
    try {
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const margin = 15;
      const contentWidth = pageWidth - 2 * margin;
      let yPosition = margin;

      const addNewPageIfNeeded = (requiredSpace: number) => {
        if (yPosition + requiredSpace > pageHeight - margin) {
          pdf.addPage();
          yPosition = margin;
          return true;
        }
        return false;
      };

      const addText = (
        text: string,
        fontSize: number,
        isBold = false,
        color: [number, number, number] = [0, 0, 0],
      ) => {
        pdf.setFontSize(fontSize);
        pdf.setFont("helvetica", isBold ? "bold" : "normal");
        pdf.setTextColor(...color);

        const lines = pdf.splitTextToSize(text, contentWidth);
        const lineHeight = fontSize * 0.35;

        addNewPageIfNeeded(lines.length * lineHeight + 5);

        lines.forEach((line: string) => {
          pdf.text(line, margin, yPosition);
          yPosition += lineHeight;
        });

        yPosition += 3;
      };

      const addSectionHeader = (text: string) => {
        addNewPageIfNeeded(15);
        addText(t(text), 14, true, [23, 46, 78]);
        yPosition += 0.5;
      };

      const addFieldValue = (
        label: string,
        value: string | number | undefined,
        link: string = "",
      ) => {
        if (!value && value !== 0) return;

        addNewPageIfNeeded(12);
        addText(`${t(label)}:`, 10, true, [60, 60, 60]);
        yPosition -= 2;

        if (link && typeof value === "string") {
          pdf.setTextColor(0, 0, 255);
          pdf.textWithLink(t(String(value)), margin, yPosition, { url: link });
          pdf.setTextColor(80, 80, 80);
          yPosition += 3.5;
        } else {
          addText(t(String(value)), 10, false, [80, 80, 80]);
        }

        yPosition += 2;
      };

      const addTable = (headers: string[], rows: string[][], title: string) => {
        const fontSize = headers.length > 10 ? 7 : headers.length > 6 ? 8 : 9;
        const cellPadding = 1.5;
        const colWidth = contentWidth / headers.length;

        let headerAngle = 0;
        if (headers.length > 6) {
          headerAngle = Math.min(75, (headers.length - 6) * 8);
        }
        const useAngledHeaders = headerAngle > 0;

        let headerHeight;
        if (useAngledHeaders) {
          const maxHeaderLength = Math.max(...headers.map((h) => t(h).length));

          const angleRad = (headerAngle * Math.PI) / 180;
          headerHeight = Math.min(maxHeaderLength * Math.sin(angleRad) * 2, 50);
        } else {
          headerHeight = 10;
        }

        if (title) {
          addSectionHeader(title);
        }

        addNewPageIfNeeded(headerHeight + 15);

        pdf.setFillColor(23, 46, 78);
        const cornerRadius = 1.5;

        const headerStartY = yPosition;
        pdf.rect(margin, headerStartY, contentWidth, headerHeight, "F");

        pdf.setTextColor(255, 255, 255);
        pdf.setFontSize(fontSize);
        pdf.setFont("helvetica", "bold");

        headers.forEach((header, i) => {
          const headerText = t(header);

          if (useAngledHeaders) {
            const xPosition = margin + i * colWidth + cellPadding;

            pdf.saveGraphicsState();
            pdf.text(
              headerText,
              xPosition,
              yPosition + headerHeight - cellPadding,
              {
                angle: headerAngle,
                align: "left",
              },
            );
            pdf.restoreGraphicsState();
          } else {
            const xPosition = margin + i * colWidth + cellPadding;
            pdf.text(headerText, xPosition, yPosition + 6);
          }
        });

        yPosition += headerHeight;

        pdf.setTextColor(0, 0, 0);
        pdf.setFont("helvetica", "normal");
        pdf.setFontSize(fontSize);

        const rowStartY = yPosition;

        rows.forEach((row, rowIndex) => {
          let maxLines = 1;
          row.forEach((cell) => {
            const cellText = pdf.splitTextToSize(
              t(String(cell)),
              colWidth - cellPadding * 2,
            );
            maxLines = Math.max(maxLines, cellText.length);
          });

          const rowHeight = Math.max(6, maxLines * (fontSize * 0.4) + 2);

          if (addNewPageIfNeeded(rowHeight + 2)) {
            pdf.setFillColor(23, 46, 78);
            pdf.rect(margin, yPosition, contentWidth, headerHeight, "F");

            pdf.setTextColor(255, 255, 255);
            pdf.setFontSize(fontSize);
            pdf.setFont("helvetica", "bold");

            headers.forEach((header, i) => {
              const headerText = t(header);

              if (useAngledHeaders) {
                const xPosition = margin + i * colWidth + cellPadding;

                pdf.saveGraphicsState();
                pdf.text(
                  headerText,
                  xPosition,
                  yPosition + headerHeight - cellPadding,
                  {
                    angle: headerAngle,
                    align: "left",
                  },
                );
                pdf.restoreGraphicsState();
              } else {
                const xPosition = margin + i * colWidth + cellPadding;
                pdf.text(headerText, xPosition, yPosition + 6);
              }
            });

            yPosition += headerHeight;
            pdf.setTextColor(0, 0, 0);
            pdf.setFont("helvetica", "normal");
            pdf.setFontSize(fontSize);
          }

          if (rowIndex % 2 === 0) {
            pdf.setFillColor(232, 237, 243);
            pdf.rect(margin, yPosition, contentWidth, rowHeight, "F");
          }

          row.forEach((cell, i) => {
            const xPosition = margin + i * colWidth;
            const cellText = pdf.splitTextToSize(
              t(String(cell)),
              colWidth - cellPadding * 2,
            );

            cellText.forEach((line: string, lineIndex: number) => {
              pdf.text(
                line,
                xPosition + cellPadding,
                yPosition + cellPadding + 2 + lineIndex * fontSize * 0.4,
              );
            });
          });

          yPosition += rowHeight;
        });

        pdf.setDrawColor(23, 46, 78);
        pdf.setLineWidth(0.5);
        pdf.roundedRect(
          margin,
          rowStartY - headerHeight,
          contentWidth,
          yPosition - rowStartY + headerHeight,
          cornerRadius,
          cornerRadius,
          "S",
        );

        yPosition += 10;
      };

      addText(
        typeof link.text === "string" ? link.text : t("Report"),
        20,
        true,
        [23, 46, 78],
      );
      addText(
        `${t("ID")}: ${viewForm.formattedId || id}`,
        10,
        false,
        [100, 100, 100],
      );

      pdf.setDrawColor(200, 200, 200);
      pdf.line(margin, yPosition, pageWidth - margin, yPosition);
      yPosition += 8;

      const processInputs = (inputList: Input[]) => {
        inputList.forEach((input) => {
          if (input.title) {
            addSectionHeader(input.title);
          }

          if (input.inputs) {
            processInputs(input.inputs);
          } else if (input.name) {
            const value = viewForm[input.name];
            if (value !== undefined && value !== null && value !== "") {
              const label =
                typeof input.label === "string" ? input.label : input.name;

              if (input.type === "file" && typeof value === "string") {
                addFieldValue(
                  label,
                  value,
                  UPLOADS_FILE_BASE_URL + "/" + value,
                );
              } else if (
                input.type === "multi-select" &&
                Array.isArray(value)
              ) {
                addFieldValue(label, value.join(", "));
              } else if (input.type === "select" || input.type === "radio") {
                const selectedOption = Array.isArray(input.options)
                  ? input.options.find((opt) => opt.value === value)
                  : null;
                addFieldValue(label, selectedOption?.label || String(value));
              } else if (input.type === "user-select") {
                // @ts-expect-error 123
                addFieldValue(label, value.value);
              } else {
                addFieldValue(label, String(value));
              }
            }
          }
        });
      };

      processInputs(flattenInputs(inputs));

      if (inputs[0].steps) {
        inputs[0].steps.forEach((step) => {
          if (step.inputs || !step.getTableDataForExport) return;
          const tablesData = step.getTableDataForExport(viewForm, users);
          tablesData.forEach((tableData) => {
            addTable(tableData.headers, tableData.rows, tableData.title);
          });
        });
      }

      if (assignReport.length > 0) {
        yPosition += 5;
        addSectionHeader(t("Assignment Status"));

        assignReport.forEach(({ fullname, status }) => {
          addFieldValue(fullname, status);
        });
      }

      const timestamp = new Date().toLocaleString();
      pdf.setFontSize(8);
      pdf.setTextColor(150, 150, 150);
      pdf.text(`${t("Generated on")} ${timestamp}`, margin, pageHeight - 10);

      pdf.save(
        `${typeof link.text === "string" ? link.text : "report"}-${id}.pdf`,
      );

      showAlert(t("PDF generated successfully"), "success");
    } catch (error) {
      console.error("Error generating PDF:", error);
      showAlert(t("Failed to generate PDF"), "error");
    }
  }, [inputs, viewForm, assignReport, t, step]);

  if (!link) return <Typography>Something went wrong</Typography>;

  return (
    <>
      {inputs?.[0]?.steps && (
        <Grid2 container spacing={1} width={1} mb={2}>
          {inputs?.[0]?.steps?.map(({ icon, title }, i) => {
            const linksLength = inputs?.[0]?.steps?.length || 1;
            return (
              <Grid2
                key={title}
                size={{
                  md: 12 / linksLength,
                  sm: 6,
                  xs: 12,
                }}
              >
                <Button
                  key={title}
                  onClick={() => setStep(i)}
                  sx={{
                    justifyContent: icon ? "space-between" : "center",
                    py: 1,
                    px: 2,
                    border: (theme) =>
                      step == i
                        ? "1px solid " + theme.palette.secondary.main
                        : "1px solid " + theme.palette.primary.main,
                    bgcolor: (theme) =>
                      step == i ? theme.palette.secondary.light : "white",
                    svg: {
                      color: (theme) =>
                        step == i ? theme.palette.secondary.main : "",
                    },
                  }}
                  fullWidth
                >
                  <span>{title}</span>
                  {icon}
                </Button>
              </Grid2>
            );
          })}
        </Grid2>
      )}
      <Stack
        ref={contentRef}
        bgcolor="secondary.light"
        p={2}
        borderRadius={1}
        sx={{
          position: "relative",
        }}
      >
        <Tooltip title="Download as PDF" arrow placement="top">
          <IconButton
            color="primary"
            sx={{
              position: "absolute",
              top: 20,
              right: 20,
            }}
            onClick={handleDownloadPDF}
          >
            <PictureAsPdfRounded />
          </IconButton>
        </Tooltip>
        <Grid2 container spacing={2}>
          {inputs.map((input) => (
            <ViewField
              key={input.name || input.title}
              input={{ ...input }}
              form={viewForm}
              activeStep={step}
              users={users}
            />
          ))}
        </Grid2>
        {(assignReport.some(
          ({ fullname }) => fullname == decodedToken.fullname,
        ) ||
          decodedToken.role == "admin" ||
          decodedToken.role == "super-admin") &&
        assignReport.filter((item) =>
          decodedToken.role == "admin" || decodedToken.role == "super-admin"
            ? true
            : item.fullname == decodedToken.fullname,
        ).length ? (
          <Stack alignItems="start" mt={2}>
            <Typography fontWeight={700}>Statuses:</Typography>
            {assignReport
              .filter((item) =>
                decodedToken.role == "admin" ||
                decodedToken.role == "super-admin"
                  ? true
                  : item.fullname == decodedToken.fullname,
              )
              .map(({ status, fullname }, i) => (
                <Stack
                  direction="row"
                  key={fullname}
                  alignItems="center"
                  gap={2}
                  sx={{
                    span: { textTransform: "capitalize" },
                  }}
                >
                  <FormControl component="fieldset">
                    <FormLabel>
                      {fullname == decodedToken.fullname ? (
                        <>My assign status:</>
                      ) : (
                        <>
                          <span>{fullname}</span> assign status:
                        </>
                      )}
                    </FormLabel>
                    <RadioGroup
                      value={status}
                      onChange={(e) =>
                        setAssignReport((prev) => {
                          const tmp = [...prev];
                          tmp[i].status = e.target.value as Statuses;
                          return tmp;
                        })
                      }
                      row
                    >
                      {[
                        {
                          label: "Open",
                        },
                        {
                          label: "In Progress",
                        },
                        {
                          label: "Closed",
                        },
                      ].map(({ label }) => (
                        <FormControlLabel
                          key={label}
                          value={label}
                          control={<Radio />}
                          label={label}
                        />
                      ))}
                    </RadioGroup>
                  </FormControl>
                </Stack>
              ))}
            <Button
              sx={{ mt: 2 }}
              fullWidth
              variant="contained"
              size="large"
              onClick={handleUpdateStatus}
            >
              update status
            </Button>
          </Stack>
        ) : (
          ""
        )}
      </Stack>
    </>
  );
};

export default View;
