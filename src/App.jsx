// src/App.jsx
import React from "react";
import { Box, Toolbar, IconButton } from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";

import Sidebar from "./components/Sidebar/Sidebar";
import Dashboard from "./pages/Dashboard";
import Galpones from "./pages/Galpones"; // <-- nueva página

function Shell() {
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  // para que el Sidebar sepa qué item resaltar
  const currentKey = location.pathname.startsWith("/galpones")
    ? "galpones"
    : "dashboard";

  // mapear las keys del Sidebar a rutas
  const handleNavigate = (key) => {
    const map = { dashboard: "/", galpones: "/galpones" };
    navigate(map[key] ?? "/");
    setMobileOpen(false);
  };

  return (
    <Box sx={{ display: "flex" }}>
      {/* Botón para abrir el sidenav en mobile */}
      <IconButton sx={{ display: { md: "none" }, m: 1 }} onClick={() => setMobileOpen(true)}>
        <MenuIcon />
      </IconButton>

      <Sidebar
        current={currentKey}
        onNavigate={handleNavigate}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: { xs: 2, md: 3 },
          maxWidth: { lg: 1440, xl: 1760 },
          mx: "auto",
        }}
      >
        <Toolbar />
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/galpones" element={<Galpones />} />
        </Routes>
      </Box>
    </Box>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <Shell />
    </BrowserRouter>
  );
}
