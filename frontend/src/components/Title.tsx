import {
  AddRounded,
  ArrowDropDownRounded,
  ListRounded,
} from "@mui/icons-material";
import { Box, Button, Collapse, Grid2, Stack, Typography } from "@mui/material";
import { useMemo, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useParams } from "react-router-dom";
import { useToken } from "../context/TokenContext";
import { links } from "../data/Sidebar";
import { LinkType } from "../types/Sidebar";
import { checkIsActive } from "../utils/functions";

const Title = ({
  link: {
    text,
    desc,
    features,
    addHref,
    listHref,
    customButton,
    showLinksFromRoute,
    links: linksFromProps,
    type,
    parent,
    customTitleButton,
  },
}: {
  link: LinkType;
}) => {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { id } = useParams();
  const showLinksFromRouteLink = useMemo<LinkType>(() => {
    return links.filter(({ href }) => href == showLinksFromRoute)[0];
  }, [showLinksFromRoute]);
  const { decodedToken, isExpired, activeProject } = useToken();
  const { pathname } = useLocation();

  const displayText =
    typeof text == "function" ? text(id as string) : text ? t(text) : "";

  const actionButton =
    (addHref || listHref || customButton) && !isExpired ? (
      <Button
        variant="contained"
        component={Link}
        to={addHref || listHref || customButton?.href || "/"}
        sx={{
          flexShrink: 0,
          gap: 2,
          justifyContent: "space-between",
          py: 1,
          px: 2,
          width: { xs: 1, sm: "auto" },
        }}
      >
        {addHref ? (
          <>
            {t("Add new")}{" "}
            {displayText?.[displayText.length - 1] == "s"
              ? displayText.slice(0, -1)
              : displayText}
            <AddRounded />
          </>
        ) : listHref ? (
          <>
            {t("Show All")} {displayText}
            <ListRounded />
          </>
        ) : (
          <>
            {customButton?.text}
            {customButton?.icon}
          </>
        )}
      </Button>
    ) : (
      ""
    );

  const isThereFeatures =
    features ||
    ((type == "form" || type == "view" || type == "edit") && parent?.features);

  const isThereDesc =
    desc ||
    ((type == "form" || type == "view" || type == "edit") && parent?.desc);

  // Get translated desc and features
  const translatedDesc = isThereDesc ? t(desc || parent?.desc || "") : "";
  const translatedFeatures = isThereFeatures
    ? (features || parent?.features)?.map((feature) => t(feature))
    : [];

  return (
    <Box mb={2}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        justifyContent="space-between"
        gap={{ xs: 1, sm: 0 }}
        mb={customTitleButton ? 1 : 0}
        alignItems={{ xs: "", sm: "center" }}
      >
        <Typography variant="h4" fontWeight={700} color="primary">
          {!showLinksFromRoute &&
            (type == "edit" ? t("Edit") : type == "view" ? t("View") : "")}{" "}
          {showLinksFromRouteLink
            ? typeof showLinksFromRouteLink.text == "function"
              ? showLinksFromRouteLink.text(id as string)
              : showLinksFromRouteLink.text
                ? t(showLinksFromRouteLink.text)
                : ""
            : displayText}{" "}
          {!showLinksFromRoute &&
            (type == "edit" || type == "view" ? `(${t("ID")}: ${id})` : "")}
        </Typography>
        <Stack direction="row" gap={1}>
          {!isThereFeatures &&
            !isThereDesc &&
            !showLinksFromRoute &&
            actionButton}
          {customTitleButton && (
            <Button
              variant="contained"
              onClick={() =>
                customTitleButton?.onClick(activeProject?.id || "")
              }
              sx={{
                flexShrink: 0,
                gap: 2,
                justifyContent: "space-between",
                py: 1,
                px: 2,
                width: { xs: 1, sm: "auto" },
              }}
            >
              {customTitleButton?.text}
              {customTitleButton?.icon}
            </Button>
          )}
        </Stack>
      </Stack>
      {isThereDesc && (
        <Typography variant="body2" color="primary">
          {translatedDesc}
        </Typography>
      )}
      {isThereFeatures && (
        <>
          <Stack
            direction={{ xs: "column-reverse", sm: "row" }}
            justifyContent="space-between"
            mt={2}
            gap={{ xs: 1, sm: 3 }}
          >
            <Button
              onClick={() => setOpen(!open)}
              color="primary"
              sx={{
                justifyContent: "space-between",
                py: 1,
                px: 2,
                bgcolor: "secondary.light",
              }}
              fullWidth
            >
              {t("Key features")}
              <ArrowDropDownRounded
                sx={{
                  transform: open ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "0.25s",
                }}
              />
            </Button>
            {actionButton}
          </Stack>
          <Collapse in={open}>
            <Box component="ul" pt={2}>
              {translatedFeatures?.map((feature, index) => (
                <Typography
                  key={index}
                  component="li"
                  variant="body2"
                  color="primary"
                  ml={2}
                >
                  {feature}
                </Typography>
              ))}
            </Box>
          </Collapse>
        </>
      )}
      {showLinksFromRoute && (
        <>
          <Stack
            direction={{ xs: "column", sm: "row" }}
            justifyContent="space-between"
            alignItems="start"
            mb={0.5}
            mt={2}
            gap={{ xs: 1, sm: 3 }}
          >
            <Grid2 spacing={1} container width={1}>
              {showLinksFromRouteLink?.links?.map(
                ({ href, permissions, icon, text }) => {
                  if (!href) return null;
                  if (permissions && !permissions.includes(decodedToken.role))
                    return null;
                  if (!showLinksFromRouteLink?.links) return null;
                  const isActive = checkIsActive({
                    links: linksFromProps,
                    href,
                    pathname: id ? pathname.replace(id, ":id") : pathname,
                  });
                  const linksLength = showLinksFromRouteLink.links.filter(
                    ({ permissions }) =>
                      !permissions || permissions.includes(decodedToken.role),
                  ).length;
                  return (
                    <Grid2
                      key={href}
                      size={{
                        md: 12 / linksLength,
                        sm: 6,
                        xs: 12,
                      }}
                    >
                      <Button
                        component={Link}
                        to={href}
                        sx={{
                          height: 1,
                          textAlign: "center",
                          justifyContent: icon ? "space-between" : "center",
                          py: 1,
                          px: 2,
                          border: (theme) =>
                            isActive
                              ? "1px solid " + theme.palette.secondary.main
                              : "1px solid " + theme.palette.primary.main,
                          bgcolor: (theme) =>
                            isActive ? theme.palette.secondary.light : "white",
                          svg: {
                            color: (theme) =>
                              isActive ? theme.palette.secondary.main : "",
                          },
                        }}
                        fullWidth
                      >
                        <span>
                          {typeof text === "function"
                            ? text(id as string)
                            : t(text as string)}
                        </span>
                        {icon}
                      </Button>
                    </Grid2>
                  );
                },
              )}
            </Grid2>
            {!!isThereFeatures || actionButton}
          </Stack>
          <Typography variant="h6" mt={2} fontWeight={700} color="primary">
            {type == "edit" ? t("Edit") : type == "view" ? t("View") : ""}{" "}
            {displayText}{" "}
            {type == "edit" || type == "view" ? `(${t("ID")}: ${id})` : ""}
          </Typography>
        </>
      )}
    </Box>
  );
};

export default Title;
