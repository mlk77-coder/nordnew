import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#172E4E",
    },
    secondary: {
      dark: "#4f7769ff",
      main: "#36D399",
      light: "#F0FFF8",
    },
    success: {
      main: "#36D399",
    },
  },
  typography: {
    button: {
      textTransform: "capitalize",
    },
  },
  spacing: 10,
  shape: {
    borderRadius: 10,
  },
});

export default theme;
