import {
  Autocomplete,
  Box,
  Button,
  Checkbox,
  Chip,
  FormControl,
  FormControlLabel,
  FormLabel,
  Grid2,
  IconButton,
  InputLabel,
  MenuItem,
  Radio,
  RadioGroup,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { FetchedOption, Input, Option } from "../types/Sidebar";

import { VisibilityOffRounded, VisibilityRounded } from "@mui/icons-material";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { LocalizationProvider } from "@mui/x-date-pickers/LocalizationProvider";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import dayjs from "dayjs";
import { Link, useLocation } from "react-router-dom";
import { API_BASE_URL, UPLOADS_FILE_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";
import { useAIFormAssist } from "../context/AIFormAssistContext";
import { FormType } from "../types/Form";
import { mergeAiSuggestionsIntoForm } from "../utils/aiFormSuggestions";
import AIDescriptionAssistant from "./AIDescriptionAssistant";
import LocationPicker from "./Inputs/LocationPicker";
import SignField from "./Inputs/SignField";

const InputField = ({
  input,
  form,
  setForm,
  handleAddNew,
  handleDeleteItem,
  editForm,
  activeStep,
}: {
  input: Input;
  form: FormType;
  setForm: Dispatch<SetStateAction<FormType>>;
  handleAddNew?: (title: string) => void;
  handleDeleteItem?: (i: number) => void;
  editForm?: FormType;
  activeStep?: number;
}) => {
  const { t } = useTranslation();
  const {
    label: _label,
    size,
    inputs,
    onValue,
    title,
    subTitle,
    multiple,
    info,
    name,
    infoType = "text",
    optional,
    assignRepetitive,
    deletable,
    repeatNumber,
    height,
    readonly,
    steps,
    aiAssistant,
  } = input;

  const aiFormAssist = useAIFormAssist();

  const _options = useMemo(() => {
    if (input.type == "user-select")
      return {
        endpoint: "users",
        name: "fullname",
      };

    return input.options;
  }, [input.options, input.type]);
  const type = useMemo(() => {
    if (input.type == "user-select" && multiple) return "multi-select";
    if (input.type == "user-select") return "select";
    return input.type;
  }, [input.type, multiple]);
  const [v, setV] = useState<FormType[0]>("");
  const [options, setOptions] = useState<Option[] | null>(null);
  const { token, activeProject } = useToken();
  const { pathname } = useLocation();
  const [showPassword, setShowPassword] = useState(false);

  const label = useMemo(
    () =>
      type == "radio" 
        ? (typeof _label === "string" ? t(_label) : _label || "") 
        : _label && (typeof _label === "string" ? t(_label) : _label) + (optional ? "" : " *"),
    [optional, _label, type, t],
  );

  useEffect(() => {
    if (!_options || options) return;
    if (Array.isArray(_options)) return setOptions(_options);

    if (typeof _options == "object") {
      (async () => {
        const options = _options as FetchedOption;
        const res = await fetch(
          `${API_BASE_URL}/${options.endpoint}?projectId=${activeProject?.id}`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          },
        );
        const data = await res.json();
        setOptions(
          data.map((item: { [key: string]: string }) => ({
            label: item[options.name],
            value: item.id,
          })),
        );
      })();
    }
  }, [_options, token, activeProject, options]);

  const handleChange = (v: FormType[0]) => {
    setV(v);
    if (name) setForm((form) => ({ ...form, [name]: v }));
  };

  useEffect(() => {
    setTimeout(() => {
      if (!name) return;
      let value: FormType[0] = "";
      switch (type) {
        case "checkbox":
          value = false;
          break;
        case "date":
        case "time":
          value = new Date().toString();
          break;
        case "radio":
          if (Array.isArray(options))
            value = options[0]?.value || options[0]?.label;
          break;
      }

      if (editForm?.[name]) {
        value =
          typeof editForm[name] == "object" && !Array.isArray(editForm[name])
            ? // @ts-expect-error 123
              editForm[name].id
            : editForm[name];
      }

      setForm((form) => ({
        ...form,
        [name]: value,
      }));
    }, 10);

    return () => {
      if (name) {
        setForm((form) => {
          // eslint-disable-next-line @typescript-eslint/no-unused-vars
          const { [name]: _, ...rest } = form;
          return rest;
        });
      }
    };
  }, [setForm, name, type, pathname, options, editForm]);

  useEffect(() => {
    if (name && form[name] !== undefined) setV(form[name]);
  }, [form, name]);

  useEffect(() => {
    setV("");
  }, [pathname]);

  return (
    <>
      {!deletable && title && (
        <Grid2 size={12}>
          <Typography variant="h6" fontWeight={700} color="primary">
            {typeof title === "string" ? t(title) : title}
          </Typography>
        </Grid2>
      )}
      {subTitle && (
        <Grid2 size={12}>
          <Typography color="primary">{typeof subTitle === "string" ? t(subTitle) : subTitle}</Typography>
        </Grid2>
      )}
      {steps &&
        steps.map((step, i) => (
          <Grid2
            key={step.title || `step-${i}`}
            size={12}
            sx={{
              display: activeStep !== i ? "none" : "flex",
            }}
          >
            <Grid2 container width={1} spacing={2}>
              <Grid2 size={12}>
                <Typography color="primary" variant="h6" fontWeight={700}>
                  {typeof step.title === "string" ? t(step.title) : step.title}
                </Typography>
              </Grid2>
              {step?.customAddElement &&
                step?.customAddElement({
                  form,
                  setForm,
                  editForm,
                })}
              {step?.inputs?.map((input) => (
                <InputField
                  key={input.name || input.title}
                  input={{ ...input }}
                  form={form}
                  setForm={setForm}
                  handleAddNew={handleAddNew}
                  handleDeleteItem={handleDeleteItem}
                  editForm={editForm}
                />
              ))}
            </Grid2>
          </Grid2>
        ))}
      {inputs &&
        inputs.map((input) => (
          <InputField
            key={input.name || input.title}
            input={{ ...input }}
            form={form}
            setForm={setForm}
            handleAddNew={handleAddNew}
            handleDeleteItem={handleDeleteItem}
            editForm={editForm}
          />
        ))}
      {label && (
        <Grid2
          size={{
            xs: 12,
            md: size == "full" || onValue || type == "textarea" ? 12 : 6,
          }}
        >
          {type == "select" ? (
            !!_options && (
              <>
                <Box
                  bgcolor="white"
                  borderRadius={1}
                  position="relative"
                  sx={
                    name && aiFormAssist?.isFieldHighlighted(name)
                      ? {
                          outline: "2px solid #36D399",
                          outlineOffset: 0,
                        }
                      : {}
                  }
                >
                  {name && aiFormAssist?.showAiBadge(name) && (
                    <Chip
                      label="✨ AI"
                      size="small"
                      sx={{
                        position: "absolute",
                        right: 8,
                        top: -10,
                        zIndex: 2,
                        height: 22,
                        fontSize: 11,
                        bgcolor: "rgba(54,211,153,0.35)",
                        color: "#172E4E",
                      }}
                    />
                  )}
                  <FormControl fullWidth size={height || "small"}>
                    <InputLabel>{label}</InputLabel>
                    <Select
                      label={label}
                      fullWidth
                      onChange={(e) =>
                        handleChange(e.target.value as FormType[0])
                      }
                      value={v}
                    >
                      {options?.map(({ label, value }) => (
                        <MenuItem key={value || label} value={value || label}>
                          {t(label)}
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Box>
                {!options?.length && (
                  <Typography
                    sx={{
                      a: {
                        color: "primary.main",
                      },
                    }}
                    variant="body2"
                    color="textSecondary"
                  >
                    No options?{" "}
                    <Typography
                      to={`/${(_options as FetchedOption)?.endpoint}/add`}
                      component={Link}
                    >
                      add options
                    </Typography>
                  </Typography>
                )}
              </>
            )
          ) : type == "select-search" ? (
            !!_options && (
              <>
                <Box bgcolor="white" borderRadius={1}>
                  <Autocomplete
                    options={options || []}
                    getOptionLabel={(option) =>
                      typeof option === "string" ? t(option) : t(option.label)
                    }
                    value={
                      options?.find((opt) => (opt.value || opt.label) === v) ||
                      null
                    }
                    onChange={(_, newValue) => {
                      if (newValue) {
                        handleChange(
                          typeof newValue === "string"
                            ? newValue
                            : newValue.value || newValue.label,
                        );
                      } else {
                        handleChange("");
                      }
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={label}
                        size={height || "small"}
                      />
                    )}
                    isOptionEqualToValue={(option, value) =>
                      (option.value || option.label) ===
                      (value.value || value.label)
                    }
                  />
                </Box>
                {!options?.length && (
                  <Typography
                    sx={{
                      a: {
                        color: "primary.main",
                      },
                    }}
                    variant="body2"
                    color="textSecondary"
                  >
                    No options?{" "}
                    <Typography
                      to={`/${(_options as FetchedOption)?.endpoint}/add`}
                      component={Link}
                    >
                      add options
                    </Typography>
                  </Typography>
                )}
              </>
            )
          ) : type == "multi-select" ? (
            !!_options && (
              <>
                <Box bgcolor="white" borderRadius={1}>
                  <Autocomplete
                    multiple
                    options={options || []}
                    getOptionLabel={(option) =>
                      typeof option === "string" ? option : option.label
                    }
                    value={
                      Array.isArray(v)
                        ? options?.filter((opt) =>
                            (v as string[]).includes(opt.value || opt.label),
                          ) || []
                        : []
                    }
                    onChange={(_, newValue) => {
                      const values: string[] = newValue.map((item) =>
                        typeof item === "string"
                          ? item
                          : item.value || item.label,
                      );
                      handleChange(values);
                    }}
                    renderInput={(params) => (
                      <TextField
                        {...params}
                        label={label}
                        size={height || "small"}
                      />
                    )}
                    isOptionEqualToValue={(option, value) =>
                      (option.value || option.label) ===
                      (value.value || value.label)
                    }
                  />
                </Box>
                {!options?.length && (
                  <Typography
                    sx={{
                      a: {
                        color: "primary.main",
                      },
                    }}
                    variant="body2"
                    color="textSecondary"
                  >
                    No options?{" "}
                    <Typography
                      to={`/${(_options as FetchedOption)?.endpoint}/add`}
                      component={Link}
                    >
                      add options
                    </Typography>
                  </Typography>
                )}
              </>
            )
          ) : type == "radio" ? (
            <FormControl component="fieldset">
              <FormLabel>{label}</FormLabel>
              <RadioGroup
                value={v}
                onChange={(e) => handleChange(e.target.value)}
                row
              >
                {options?.map(({ label, value }) => (
                  <FormControlLabel
                    key={value || label}
                    value={value}
                    control={<Radio />}
                    label={t(label)}
                  />
                ))}
              </RadioGroup>
            </FormControl>
          ) : type == "file" ? (
            <Stack>
              <Typography color="primary" mb={2}>
                {label}
              </Typography>
              <Button
                component="label"
                variant="outlined"
                fullWidth
                sx={{
                  justifyContent: "flex-start",
                  textTransform: "unset",
                  bgcolor: "white",
                  height: 40,
                }}
              >
                {v && typeof v == "object"
                  ? Object.values(v as FileList)
                      .map((file) => file.name)
                      .join(", ")
                  : editForm
                    ? "Change the file"
                    : "Choose the files"}
                <input
                  multiple={multiple}
                  type="file"
                  onChange={(e) => {
                    handleChange(
                      e.target.files?.length
                        ? e.target.files
                        : editForm
                          ? name
                            ? editForm[name]
                            : ""
                          : "",
                    );
                  }}
                  hidden
                />
              </Button>
              {editForm && name && (
                <Typography
                  sx={{
                    fontSize: 12,
                    mt: 1,
                    a: {
                      color: "secondary.main",
                      fontSize: 12,
                    },
                  }}
                >
                  Old file{" "}
                  <Link
                    to={UPLOADS_FILE_BASE_URL + "/" + editForm[name]}
                    target="_blank"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    {editForm[name] as string}
                  </Link>
                </Typography>
              )}
            </Stack>
          ) : type == "time" ? (
            <Box bgcolor="white" borderRadius={1}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <TimePicker
                  label={label}
                  value={v ? dayjs(v as string) : null}
                  onChange={(value) =>
                    value && handleChange(value.format("h:mm:ss A"))
                  }
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true,
                    },
                  }}
                />
              </LocalizationProvider>
            </Box>
          ) : type == "date" ? (
            <Box bgcolor="white" borderRadius={1}>
              <LocalizationProvider dateAdapter={AdapterDayjs}>
                <DatePicker
                  label={label}
                  value={v ? dayjs(v as string) : null}
                  onChange={(value) =>
                    value && handleChange(value.format("ddd, D MMM YYYY"))
                  }
                  slotProps={{
                    textField: {
                      size: "small",
                      fullWidth: true,
                    },
                  }}
                />
              </LocalizationProvider>
            </Box>
          ) : type == "checkbox" ? (
            <FormControlLabel
              control={
                <Checkbox
                  value={v}
                  onChange={(_, checked) => {
                    handleChange(checked);
                  }}
                />
              }
              label={(label as string).replace("*", "")}
            />
          ) : type == "location" ? (
            <LocationPicker
              label={label as string}
              value={v as string}
              onChange={(v) => handleChange(v)}
            />
          ) : type == "sign" ? (
            <SignField
              label={label as string}
              onChange={(v) => handleChange(v)}
              onClear={() => {}}
              value={v as string}
            />
          ) : (
            <Stack position="relative" bgcolor="white" borderRadius={1}>
              {name && aiFormAssist?.showAiBadge(name) && (
                <Chip
                  label="✨ AI"
                  size="small"
                  sx={{
                    position: "absolute",
                    right: 12,
                    top: 4,
                    zIndex: 2,
                    height: 22,
                    fontSize: 11,
                    bgcolor: "rgba(54,211,153,0.35)",
                    color: "#172E4E",
                  }}
                />
              )}
              <TextField
                sx={{
                  display: type == "hidden" ? "none" : "",
                  ...(name && aiFormAssist?.isFieldHighlighted(name)
                    ? {
                        "& .MuiOutlinedInput-notchedOutline": {
                          borderColor: "#36D399",
                          borderWidth: 2,
                        },
                      }
                    : {}),
                }}
                slotProps={{
                  input: {
                    readOnly: readonly,
                  },
                }}
                size={height || "small"}
                fullWidth
                label={label}
                multiline={type == "textarea"}
                minRows={type == "textarea" ? 3 : undefined}
                maxRows={type == "textarea" ? 6 : undefined}
                value={v}
                onChange={(e) => handleChange(e.target.value)}
                type={
                  type == "password"
                    ? !showPassword
                      ? "password"
                      : "text"
                    : type
                }
              />
              {aiAssistant &&
                name &&
                (type == "textarea" || type == "text") && (
                  <AIDescriptionAssistant
                    description={String(v ?? "")}
                    moduleType={aiAssistant.moduleType}
                    onSuggestions={(fields: Record<string, string>) => {
                      const keys = mergeAiSuggestionsIntoForm(
                        aiAssistant.moduleType,
                        fields,
                        setForm,
                      );
                      aiFormAssist?.notifySuggestionsApplied(keys);
                    }}
                  />
                )}
              {type == "password" && (
                <IconButton
                  sx={{
                    position: "absolute",
                    right: 5,
                    top: "50%",
                    transform: "translateY(-50%)",
                    svg: {
                      fontSize: height == "medium" ? "unset" : 15,
                    },
                  }}
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <VisibilityOffRounded />
                  ) : (
                    <VisibilityRounded />
                  )}
                </IconButton>
              )}
            </Stack>
          )}
          {info &&
            (infoType == "text" ? (
              <Typography
                sx={{
                  a: {
                    color: "primary.main",
                  },
                }}
                variant="body2"
                color="textSecondary"
              >
                {typeof info === "string" ? t(info) : info}
              </Typography>
            ) : (
              info
            ))}
        </Grid2>
      )}
      {typeof v == "string" &&
        onValue?.[v]?.map((input) => (
          <InputField
            key={input.name || input.title}
            input={{ ...input }}
            form={form}
            setForm={setForm}
            handleAddNew={handleAddNew}
            handleDeleteItem={handleDeleteItem}
            editForm={editForm}
          />
        ))}
      {deletable && handleDeleteItem && repeatNumber && (
        <Grid2 size={12}>
          <Stack alignItems="end">
            <Button
              variant="contained"
              color="error"
              onClick={() => handleDeleteItem(repeatNumber)}
            >
              Delete
            </Button>
          </Stack>
        </Grid2>
      )}
      {!deletable && assignRepetitive && handleAddNew && title && (
        <Grid2 size={12}>
          <Stack alignItems="end">
            <Button variant="contained" onClick={() => handleAddNew(title)}>
              {t("form.add_new")}
            </Button>
          </Stack>
        </Grid2>
      )}
    </>
  );
};

export default InputField;
