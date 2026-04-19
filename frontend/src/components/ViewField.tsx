import { Grid2, Typography } from "@mui/material";
import { Input, Option } from "../types/Sidebar";

import { useMemo } from "react";
import { Link } from "react-router-dom";
import { UPLOADS_FILE_BASE_URL } from "../API_URL";
import { FormType } from "../types/Form";
import { useTranslation } from "react-i18next";

const ViewField = ({
  input: {
    label,
    size,
    type,
    inputs,
    onValue,
    title,
    subTitle,
    name,
    deletable,
    steps,
    info,
    infoType,
    showInfoOnView,
    multiple: _multiple,
  },
  form,
  activeStep,
  users,
}: {
  input: Input;
  form: FormType;
  activeStep?: number;
  users: Option[];
}) => {
  const { t } = useTranslation();

  const value = useMemo(() => {
    if (!name) return "";
    return form[name];
  }, [form, name]);

  return (
    <>
      {!deletable && title && (
        <Grid2 size={12}>
          <Typography variant="h6" fontWeight={700} color="primary">
            {t(title)}
          </Typography>
        </Grid2>
      )}
      {subTitle && (
        <Grid2 size={12}>
          <Typography color="primary">{t(subTitle)}</Typography>
        </Grid2>
      )}

      {steps &&
        steps.map((step, i) => (
          <Grid2
            size={12}
            sx={{
              display: activeStep !== i ? "none" : "flex",
            }}
          >
            <Grid2 container width={1} spacing={2}>
              <Grid2 size={12}>
                <Typography color="primary" variant="h6" fontWeight={700}>
                  {t(step.title)}
                </Typography>
              </Grid2>
              {step?.customViewElement &&
                step?.customViewElement({
                  form,
                })}
              {step?.inputs?.map((input) => (
                <ViewField
                  key={input.name || input.title}
                  input={{ ...input }}
                  form={form}
                  activeStep={activeStep}
                  users={users}
                />
              ))}
            </Grid2>
          </Grid2>
        ))}
      {inputs &&
        inputs.map((input) => (
          <ViewField
            key={input.name}
            input={{ ...input }}
            form={form}
            activeStep={activeStep}
            users={users}
          />
        ))}
      {label && (
        <Grid2
          size={{
            xs: 12,
            md: size == "full" || onValue || type == "textarea" ? 12 : 6,
          }}
        >
          <Typography fontWeight={700}>{t(label as string)}:</Typography>
          <Typography
            color="primary.main"
            sx={{
              a: {
                color: "secondary.main",
              },
            }}
          >
            {name && (
              <>
                {type == "file" ? (
                  <Link
                    to={UPLOADS_FILE_BASE_URL + "/" + value}
                    target="_blank"
                    onClick={(e) => {
                      e.stopPropagation();
                    }}
                  >
                    {value as string}
                  </Link>
                ) : type == "user-select" ? (
                  // @ts-expect-error 123
                  t(value?.value)
                ) : value ? (
                  t(String(value))
                ) : (
                  "-"
                )}
              </>
            )}
          </Typography>

          {showInfoOnView &&
            info &&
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
                {info}
              </Typography>
            ) : (
              info
            ))}
        </Grid2>
      )}
      {name &&
        typeof (form[name] as string) == "string" &&
        onValue?.[form[name] as string]?.map((input) => (
          <ViewField
            key={input.name}
            input={{ ...input }}
            form={form}
            users={users}
          />
        ))}
    </>
  );
};

export default ViewField;
