// src/app/theme.js
import { createTheme } from "@mui/material/styles";

export const theme = createTheme({
  palette: {
    mode: "light",
    primary: { main: "#16a34a", light: "#dcfce7" },
    secondary: { main: "#0ea5e9" },
    error: { main: "#ef4444" },
    warning: { main: "#facc15" },
    background: {
      default: "#f5f7fa", // fondo general
      paper: "#ffffff",   // cards
    },
    text: {
      primary: "#1f2937",
      secondary: "#6b7280",
    },
    divider: "#e5e7eb",
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
    h6: { fontWeight: 600 },
    subtitle2: { fontWeight: 500, color: "#6b7280" },
  },
  shape: {
    borderRadius: 12,
  },
  components: {
    MuiCard: {
      styleOverrides: {
        root: {
          boxShadow: "0 4px 20px rgba(0,0,0,0.05)",
          border: "1px solid #e5e7eb",
        },
      },
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          backgroundColor: "#ffffff",
          borderRight: "1px solid #e5e7eb",
        },
      },
    },
  },
});
