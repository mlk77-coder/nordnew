import { Button, Stack, Tooltip } from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation, useParams } from "react-router-dom";
import { useToken } from "../context/TokenContext";
import { LinkType } from "../types/Sidebar";
import { checkIsActive } from "../utils/functions";

const LinkButton = ({
  link: { text, href, links, onClick, permissions, hideOnSidebar, icon, to },
  setOpen,
  iconColor,
  bgcolor,
  color,
}: {
  setOpen?: Dispatch<SetStateAction<boolean>>;
  link: LinkType;
  iconColor?: string;
  bgcolor?: string;
  color?: string;
}) => {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [active, setActive] = useState(false);
  const { decodedToken } = useToken();
  const { id } = useParams();

  // Get translated text
  const displayText = typeof text === "string" ? t(text) || text : text;

  useEffect(() => {
    setActive(
      checkIsActive({
        links,
        href,
        pathname: id ? pathname.replace(id, ":id") : pathname,
      }),
    );
  }, [pathname, href, links, id]);

  if (
    (permissions && !permissions.includes(decodedToken.role)) ||
    hideOnSidebar
  )
    return null;

  return (
    <Stack>
      <Stack direction="row" position="relative" alignItems="center">
        <Tooltip title={displayText as string} followCursor placement="right">
          <Button
            key={displayText as string}
            {...(onClick
              ? { component: Button }
              : { component: Link, to: to || href })}
            fullWidth
            onClick={() => {
              if (onClick) onClick();
              if (setOpen) setOpen(false);
            }}
            variant={active ? "contained" : "text"}
            sx={{
              ...(bgcolor ? { bgcolor } : {}),
              ...(color ? { color } : {}),
              justifyContent: "flex-start",
              height: 50,
              borderRadius: 1,
              px: 2,
              textAlign: "unset",
              span: {
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
                display: "block",
                width: 1,
                pl: icon ? 1 : 0,
              },
              svg: {
                fontSize: 20,
                color: active ? "secondary.main" : iconColor || "primary.main",
              },
            }}
          >
            {icon}
            <span>{displayText as string}</span>
          </Button>
        </Tooltip>
      </Stack>
    </Stack>
  );
};

export default LinkButton;
