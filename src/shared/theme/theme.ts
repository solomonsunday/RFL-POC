import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#263238" },
    background: { default: "#f5f7f8", paper: "#ffffff" },
    error: { main: "#b42318" },
  },
  shape: { borderRadius: 8 },
});
