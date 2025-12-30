"use client";

import { createTheme, ThemeProvider, CssBaseline, IconButton } from "@mui/material";
import { useState } from "react";
import DarkModeIcon from "@mui/icons-material/DarkMode";
import LightModeIcon from "@mui/icons-material/LightMode";

export default function ThemeWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const [mode, setMode] = useState<"light" | "dark">("dark");

  const theme = createTheme({
    palette: {
      mode,
      primary: {
        main: "#4f46e5", // soft indigo
      },
      background: {
        default: mode === "dark" ? "#020617" : "#f8fafc",
        paper: mode === "dark" ? "#0f172a" : "#ffffff",
      },
    },
    shape: {
      borderRadius: 12,
    },
  });

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}

      {/* Dark Mode Toggle */}
      <IconButton
        onClick={() => setMode(mode === "light" ? "dark" : "light")}
        sx={{
          position: "fixed",
          bottom: 20,
          right: 20,
          bgcolor: "background.paper",
          boxShadow: 3,
        }}
      >
        {mode === "dark" ? <LightModeIcon /> : <DarkModeIcon />}
      </IconButton>
    </ThemeProvider>
  );
}
