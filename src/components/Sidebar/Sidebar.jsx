// src/components/Sidebar/Sidebar.jsx
import React from "react";
import {
  Box,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  Typography,
  useMediaQuery,
} from "@mui/material";
import { useTheme } from "@mui/material/styles";

const drawerWidth = 270;

const items = [
  { key: "dashboard", label: "Dashboard" },
  { key: "galpones",  label: "Galpones"},
  { key: "lotes",     label: "Lotes" },
  { key: "registros", label: "Registros" },
  { key: "parametros",label: "Parámetros" },
];

export default function Sidebar({
  current = "dashboard",
  onNavigate = () => {},
  mobileOpen = false,
  onCloseMobile = () => {},
}) {
  const theme = useTheme();
  const isDesktop = useMediaQuery(theme.breakpoints.up("md"));

  const drawerContent = (
    <Box sx={{ p: 2 }}>
      <Typography variant="h6" color="text.primary" gutterBottom>
        🐔 Avicontrol
      </Typography>
      <List sx={{ mt: 1 }}>
        {items.map((it) => {
          const selected = current === it.key;
          return (
            <ListItemButton
              key={it.key}
              selected={selected}
              onClick={() => onNavigate(it.key)}
              sx={{
                borderRadius: 1.5,
                mb: 0.5,
                "&.Mui-selected": {
                  bgcolor: "primary.main",
                  color: "primary.contrastText",
                  "& .MuiListItemText-primary": { color: "primary.contrastText" },
                },
                "&.Mui-selected:hover": { bgcolor: "primary.main" },
              }}
            >
              <ListItemText
                primary={it.label}
                primaryTypographyProps={{
                  fontWeight: 600,
                  color: selected ? "primary.contrastText" : "text.primary",
                }}
              />
            </ListItemButton>

            

          );
        })}
      </List>
    </Box>
  );

  return (
    <>
      {/* Desktop */}
      {isDesktop ? (
        <Drawer
          variant="permanent"
          sx={{
            width: drawerWidth,
            flexShrink: 0,
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              bgcolor: "background.paper",
              borderRight: "1px solid",
              borderColor: "divider",
            },
          }}
          open
        >
          <Toolbar />
          {drawerContent}
        </Drawer>
      ) : (
        // Mobile
        <Drawer
          variant="temporary"
          open={mobileOpen}
          onClose={onCloseMobile}
          ModalProps={{
            keepMounted: true, // mejora performance en mobile
          }}
          sx={{
            "& .MuiDrawer-paper": {
              width: drawerWidth,
              boxSizing: "border-box",
              bgcolor: "background.paper",
              borderRight: "1px solid",
              borderColor: "divider",
            },
          }}
        >
          <Toolbar />
          {drawerContent}
        </Drawer>
      )}
    </>
  );
}
