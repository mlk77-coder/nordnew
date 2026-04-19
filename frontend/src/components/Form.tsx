import {
  Button,
  Checkbox,
  FormControlLabel,
  Grid2,
  Stack,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { API_BASE_URL } from "../API_URL";
import { useAlert } from "../context/AlertContext";
import { useToken } from "../context/TokenContext";
import { useGetLink } from "../hooks/useGetLink";
import { FormType } from "../types/Form";
import { Input } from "../types/Sidebar";
import {
  findLastRepeatedGroupsRepeatNumber,
  findRepetitiveGroup,
  flattenInputs,
} from "../utils/functions";
import InputField from "./InputField";

const Form = () => {
  const { t } = useTranslation();
  const link = useGetLink();
  const [form, setForm] = useState<FormType>({});
  const navigate = useNavigate();
  const { token, activeProject, setActiveProject } = useToken();
  const [stayOnPage, setStayOnPage] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(false);
  const { showAlert, closeAlert } = useAlert();
  const { id } = useParams();
  const { pathname } = useLocation();
  const [inputs, setInputs] = useState<Input[]>([]);
  const [editForm, setEditForm] = useState<FormType>({});
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (id && link)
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

        if (res.ok) setEditForm(data.data);
      })();
    else setEditForm({});
  }, [token, id, pathname, link]);

  useEffect(() => {
    if (!editForm || !link?.inputs) return;
    const inputs: Input[] = [];
    const fi = flattenInputs(link.inputs as Input[]);

    for (const key in editForm) {
      if (Object.prototype.hasOwnProperty.call(editForm, key)) {
        const match = key.match(/--(\d+)/);
        if (match) {
          const tmpKey: string = key.replace(/--\d+/, "");
          const input = fi.find((input) => input.name == tmpKey);

          if (input && input.parent)
            inputs.push({
              ...input.parent,
              inputs: input.parent.inputs?.map((input) => ({
                ...input,
                name: `${input.name}--${match[1]}`,
              })),
              repeatNumber: parseInt(match[1]),
              deletable: true,
            });
        }
      }
    }

    setInputs((prev) => [
      ...prev,
      ...Array.from(
        new Map(inputs.map((item) => [item.repeatNumber, item])).values(),
      ),
    ]);
  }, [editForm, link?.inputs]);

  useEffect(() => {
    if (link?.inputs) setInputs(link.inputs as Input[]);
  }, [pathname, link]);

  if (!link) return <Typography>Something went wrong</Typography>;

  const handleSubmit = async () => {
    closeAlert();
    setLoading(true);

    const inputs = link.inputs as Input[];
    if (!inputs) return;

    const fi = flattenInputs(inputs);

    for (let i = 0; i < fi.length; i++) {
      const input = fi[i];
      if (!input.name || input.optional || input.type === "checkbox") continue;

      const value = form[input.name];
      if (value === "" || (value instanceof FileList && value.length === 0)) {
        setLoading(false);
        return showAlert(`${input.label} is required`, "error");
      }
    }

    if (inputs[0].steps) {
      const steps = inputs[0].steps;
      let error = "";
      steps.forEach((step) => {
        if (!step.customRequiredFunction || error) return;
        error = step.customRequiredFunction(form);
        if (error) return;
      });
      if (error) {
        setLoading(false);
        return showAlert(error, "error");
      }
    }

    const API_ROUTE = link.href?.replace(
      /\/report|\/add|\/safety-tools\/checklists|\//gi,
      "",
    );

    let endpoint = `reports?type=${API_ROUTE}&projectId=${activeProject?.id}&editId=${id}`;

    if (link.endpoint) {
      endpoint = link.endpoint;
      
      // Build query parameters only if they have valid values
      const queryParams = [];
      if (activeProject?.id) {
        queryParams.push(`projectId=${activeProject.id}`);
      }
      if (id) {
        queryParams.push(`editId=${id}`);
      }
      
      if (queryParams.length > 0) {
        const separator = link.endpoint.includes("?") ? "&" : "?";
        endpoint = `${link.endpoint}${separator}${queryParams.join("&")}`;
      }
    }

    try {
      let body: FormData | string;
      const headers: Record<string, string> = {
        Authorization: `Bearer ${token}`,
      };

      const hasFiles = Object.values(form).some(
        (v) => v instanceof FileList && v.length > 0,
      );

      if (hasFiles) {
        body = new FormData();
        Object.keys(form).forEach((key) => {
          const value = form[key];

          if (value instanceof FileList) {
            Array.from(value).forEach((file) =>
              (body as FormData).append(key, file),
            );
          }
        });
        const formWithoutFiles = Object.fromEntries(
          Object.entries(form).filter(
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            ([_, value]) => !(value instanceof FileList),
          ),
        );
        (body as FormData).append("data", JSON.stringify(formWithoutFiles));
      } else {
        body = JSON.stringify(form);
        headers["Content-Type"] = "application/json";
      }

      const res = await fetch(`${API_BASE_URL}/${endpoint}`, {
        method: id ? "PATCH" : "POST",
        headers,
        body,
      });

      const data = await res.json();

      setLoading(false);
      showAlert(data.message, res.ok ? "success" : "error");

      if (res.ok && !activeProject && link.endpoint == "projects") {
        setActiveProject({
          id: data.createdProjectId,
          name: form.name as string,
        });
      }

      setTimeout(() => {
        if (res.ok)
          if (!stayOnPage) {
            navigate(link.listHref || "/");
          } else {
            setForm((prev) => {
              const newForm: FormType = {};
              Object.keys(prev).forEach((key) => {
                newForm[key] = "";
              });
              return newForm;
            });
            closeAlert();
          }
      }, 2000);
    } catch (err) {
      setLoading(false);
      console.error(err);
      showAlert("Failed to submit form", "error");
    }
  };

  const handleAddNew = (title: string) => {
    if (!link.inputs) return;
    const groupToDuplicate = findRepetitiveGroup(link.inputs as Input[], title);
    const repeatNumber = findLastRepeatedGroupsRepeatNumber(inputs, title);
    let redCount = 1;

    const repeatInputsInTree = (_inputs: Input[], title: string): Input[] => {
      return _inputs.flatMap((input) => {
        if (
          input.title === title &&
          input.assignRepetitive &&
          input.repeatNumber
        )
          redCount = input.repeatNumber + 1;

        if (
          redCount == repeatNumber &&
          groupToDuplicate &&
          input.title === title &&
          input.assignRepetitive
        )
          return [
            input,
            {
              ...groupToDuplicate,
              inputs: groupToDuplicate.inputs?.map((input) => ({
                ...input,
                name: `${input.name}--${repeatNumber}`,
              })),
              deletable: true,
              repeatNumber,
            },
          ];

        if (input.inputs) {
          return {
            ...input,
            inputs: repeatInputsInTree(input.inputs, title),
          };
        }

        return input;
      });
    };

    setInputs((inputs) => repeatInputsInTree(inputs, title));
  };

  const handleDeleteItem = (repeatNumber: number) => {
    const deleteByRepeatNumber = (
      inputs: Input[],
      repeatNumber: number,
    ): Input[] => {
      return inputs
        .filter((input) => input.repeatNumber !== repeatNumber) // remove matches at this level
        .map((input) => {
          // if has nested inputs, clean them too
          if (input.inputs && input.inputs.length > 0) {
            return {
              ...input,
              inputs: deleteByRepeatNumber(input.inputs, repeatNumber),
            };
          }
          return input;
        });
    };

    setInputs((inputs) => deleteByRepeatNumber(inputs, repeatNumber));
  };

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
                  onClick={() => setStep(i)}
                  sx={{
                    height: 1,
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
      <Stack bgcolor="secondary.light" p={2} borderRadius={1}>
        <Grid2 container spacing={2} mb={2}>
          {inputs.map((input) => (
            <InputField
              key={input.name || input.title}
              input={{ ...input }}
              form={form}
              setForm={setForm}
              handleAddNew={handleAddNew}
              handleDeleteItem={handleDeleteItem}
              editForm={editForm}
              activeStep={step}
            />
          ))}
          {!(inputs?.[0]?.steps && step < inputs?.[0]?.steps?.length - 1) && (
            <Grid2 size={12}>
              <FormControlLabel
                control={
                  <Checkbox
                    size="small"
                    checked={stayOnPage}
                    onChange={(e) => setStayOnPage(e.target.checked)}
                  />
                }
                label={
                  <Typography fontSize={14}>
                    {t("Stay on this page after submit?")}
                  </Typography>
                }
              />
            </Grid2>
          )}
        </Grid2>

        <Stack mt={2}>
          {inputs?.[0]?.steps && step < inputs?.[0]?.steps?.length - 1 ? (
            <Button
              size="large"
              loading={loading}
              variant="contained"
              fullWidth
              onClick={() => setStep(step + 1)}
            >
              {t("form.next")}
            </Button>
          ) : (
            <Button
              size="large"
              loading={loading}
              variant="contained"
              fullWidth
              onClick={handleSubmit}
            >
              {t("Save")}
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
              {t("form.back")}
            </Button>
          )}
        </Stack>
      </Stack>
    </>
  );
};

export default Form;
