import {
  KeyboardArrowDownRounded,
  KeyboardArrowRightRounded,
  MenuRounded,
  PersonOutlineRounded,
  QrCodeScannerRounded,
} from "@mui/icons-material";
import {
  Avatar,
  Button,
  Menu,
  MenuItem,
  Stack,
  Tooltip,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { Dispatch, SetStateAction, useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { Link, useLocation } from "react-router-dom";
import { API_BASE_URL } from "../API_URL";
import { useToken } from "../context/TokenContext";
import NotificationDropdown from "./NotificationDropdown";

const Header = ({
  setOpen,
}: {
  setOpen: Dispatch<SetStateAction<boolean>>;
}) => {
  const { t, i18n } = useTranslation();
  const { setActiveProject, decodedToken, activeProject, token } = useToken();
  const [projects, setProjects] = useState<{ id: string; name: string }[]>([]);
  const [projectsAnchorEl, setProjectsAnchorEl] = useState<null | HTMLElement>(
    null,
  );
  const [languageAnchorEl, setLanguageAnchorEl] = useState<null | HTMLElement>(
    null,
  );
  const projectsMenuOpen = Boolean(projectsAnchorEl);
  const languageMenuOpen = Boolean(languageAnchorEl);
  const [userMenuAnchorEl, setUserMenuAnchorEl] = useState<null | HTMLElement>(
    null,
  );
  const userMenuOpen = Boolean(userMenuAnchorEl);
  const { pathname } = useLocation();
  const matches = useMediaQuery((theme) => theme.breakpoints.down("md"));

  const languages = [
    { code: "en", name: "English", flag: "GB" },
    { code: "fr", name: "Français", flag: "FR" },
    { code: "de", name: "Deutsch", flag: "DE" },
    { code: "sv", name: "Svenska", flag: "SE" },
    { code: "da", name: "Dansk", flag: "DK" },
    { code: "no", name: "Norsk", flag: "NO" },
    { code: "fi", name: "Suomi", flag: "FI" },
    { code: "tr", name: "Türkçe", flag: "🇹🇷" },
  ];

  const currentLanguage =
    languages.find((lang) => lang.code === i18n.language) || languages[0];

  const handleLanguageChange = (languageCode: string) => {
    i18n.changeLanguage(languageCode);
    setLanguageAnchorEl(null);
  };

  useEffect(() => {
    (async () => {
      const res = await fetch(`${API_BASE_URL}/projects`, {
        method: "GET",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await res.json();
      if (res.ok) setProjects(data);
    })();
  }, [token, pathname]);

  const nameParts = decodedToken.fullname?.split(" ");
  const avatarName = (
    nameParts.length > 1
      ? nameParts[0][0] + nameParts[1][0]
      : nameParts[0].substring(0, 2)
  ).toUpperCase();

  return (
    <>
      <Stack
        position="fixed"
        height={120}
        width={{ xs: 1, lg: "calc(100vw - 400px)" }}
        direction="row"
        alignItems="center"
        sx={{ right: 0 }}
        py={3}
        px={2}
        gap={{ xs: 1, lg: 2 }}
        justifyContent="end"
      >
        {activeProject ? (
          <Button
            onClick={(e) => setProjectsAnchorEl(e.currentTarget)}
            sx={{
              display: { xs: "none", md: "flex" },
              justifyContent: "space-between",
              bgcolor: "secondary.light",
              py: 1,
              px: 2,
              gap: 2,
            }}
          >
            Active Project: {activeProject?.name}
            <KeyboardArrowDownRounded
              sx={{
                fontSize: 20,
                transform: projectsMenuOpen ? "rotate(180deg)" : "rotate(0deg)",
                transition: "transform 0.25s",
              }}
            />
          </Button>
        ) : (
          <Button
            sx={{
              display: { xs: "none", md: "flex" },
              justifyContent: "space-between",
              bgcolor: "secondary.light",
              py: 1,
              px: 2,
              gap: 2,
            }}
            component={Link}
            to="/company-settings/projects/add"
          >
            {t("createFirstProject") || "Create your first project"}
          </Button>
        )}
        <Button
          sx={{
            display: { xs: "none", md: "flex" },
            justifyContent: "space-between",
            bgcolor: "secondary.light",
            py: 1,
            px: 2,
            gap: 2,
          }}
          component={Link}
          to="/company-settings/projects"
        >
          {decodedToken.companyName}
        </Button>
        <Button
          sx={{
            justifyContent: "space-between",
            bgcolor: "secondary.light",
            py: 1,
            px: 2,
            gap: 1,
            span: {
              display: "block",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            },
          }}
          onClick={(e) => matches && setUserMenuAnchorEl(e.currentTarget)}
        >
          <Avatar
            sx={{
              width: 25,
              height: 25,
              bgcolor: "primary.main",
            }}
          >
            <Typography fontSize={10} color="primary.contrastText">
              {avatarName}
            </Typography>
          </Avatar>
          <Typography component="span" fontSize={14}>
            {decodedToken.fullname}
          </Typography>
          <KeyboardArrowDownRounded
            sx={{
              display: { xs: "flex", md: "none" },
              transform: userMenuOpen ? "rotate(180deg)" : "rotate(0deg)",
              transition: "transform 0.25s",
            }}
          />
        </Button>
        <NotificationDropdown token={token} />
        <Tooltip title={t("recordSignInOut") || "Record a sign in/out"}>
          <Button
            sx={{
              color: "primary.main",
              bgcolor: "secondary.light",
              p: 1,
              minWidth: 0,
            }}
            component={Link}
            to="/qr-reader"
          >
            <QrCodeScannerRounded />
          </Button>
        </Tooltip>
        <Button
          onClick={(e) => setLanguageAnchorEl(e.currentTarget)}
          sx={{
            bgcolor: "secondary.light",
            py: 1,
            display: { xs: "none", md: "flex" },
            px: 2,
            gap: 1,
            minWidth: 0,
          }}
        >
          {currentLanguage.flag}
          <KeyboardArrowDownRounded
            sx={{
              fontSize: 20,
              transition: "0.25s",
              transform: languageMenuOpen ? "rotate(180deg)" : "",
            }}
          />
        </Button>
        <Button
          sx={{
            display: { lg: "none" },
            color: "primary.main",
            bgcolor: "secondary.light",
            p: 1,
            minWidth: 0,
          }}
          onClick={() => setOpen(true)}
        >
          <MenuRounded />
        </Button>
        <Menu
          anchorEl={projectsAnchorEl}
          open={projectsMenuOpen}
          onClose={() => setProjectsAnchorEl(null)}
          slotProps={{
            paper: {
              sx: {
                minWidth: 250,
              },
            },
          }}
        >
          {projects.map((project) => (
            <MenuItem
              selected={activeProject?.id === project.id}
              key={project.id}
              onClick={() => {
                setProjectsAnchorEl(null);
                setActiveProject({ name: project.name, id: project.id });
              }}
              sx={{ textTransform: "capitalize" }}
            >
              {project.name}
            </MenuItem>
          ))}
        </Menu>
        <Menu
          anchorEl={languageAnchorEl}
          open={languageMenuOpen}
          onClose={() => setLanguageAnchorEl(null)}
          slotProps={{
            paper: {
              sx: {
                minWidth: { xs: 250, md: 150 },
              },
            },
          }}
        >
          {languages.map((language) => (
            <MenuItem
              key={language.code}
              selected={i18n.language === language.code}
              onClick={() => handleLanguageChange(language.code)}
              sx={{ gap: 1.5 }}
            >
              <Typography
                sx={{
                  width: 25,
                  height: 25,
                  fontSize: 12,
                  bgcolor: "secondary.light",
                  borderRadius: 0.5,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {language.flag}
              </Typography>
              <Typography>{language.name}</Typography>
            </MenuItem>
          ))}
        </Menu>
        <Menu
          anchorEl={userMenuAnchorEl}
          open={userMenuOpen}
          onClose={() => setUserMenuAnchorEl(null)}
          slotProps={{
            paper: {
              sx: {
                minWidth: 250,
              },
            },
          }}
        >
          <MenuItem
            component={Link}
            to="/my-profile"
            onClick={() => setUserMenuAnchorEl(null)}
          >
            <PersonOutlineRounded sx={{ mr: 1, fontSize: 20 }} />
            My profile
          </MenuItem>
          <MenuItem
            component={Link}
            to="/company-settings/projects"
            onClick={() => setUserMenuAnchorEl(null)}
          >
            Company: {decodedToken.companyName}
          </MenuItem>
          <MenuItem
            onClick={(e) => {
              setLanguageAnchorEl(e.currentTarget);
            }}
            sx={{
              justifyContent: "space-between",
            }}
          >
            {currentLanguage.flag}
            <KeyboardArrowRightRounded />
          </MenuItem>
          {activeProject ? (
            <MenuItem
              sx={{
                justifyContent: "space-between",
              }}
              onClick={(e) => {
                setProjectsAnchorEl(e.currentTarget);
              }}
            >
              Active Project: {activeProject?.name}
              <KeyboardArrowRightRounded />
            </MenuItem>
          ) : (
            <MenuItem
              component={Link}
              to="/company-settings/projects/add"
              onClick={() => setUserMenuAnchorEl(null)}
            >
              Create your first project
            </MenuItem>
          )}
        </Menu>
      </Stack>
    </>
  );
};

export default Header;
