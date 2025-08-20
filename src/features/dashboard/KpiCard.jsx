// src/features/dashboard/KpiCard.jsx
import React from "react";
import {
  Card, CardContent, Stack, Typography, Box, Skeleton
} from "@mui/material";
import { alpha, useTheme } from "@mui/material/styles";

export default function KpiCard({
  label,
  value,
  suffix = "",
  delta = null,   // { sign: "up" | "down", value: number }
  helper = "",
  icon = null,
  tone = "primary",
  size = "md",    // "sm" | "md" | "lg"
  loading = false,
  onClick,
  sx = {},        // <--- permite sobreescribir estilos desde afuera
}) {
  const theme = useTheme();

  const toneColor = {
    primary: theme.palette.primary.main,
    success: theme.palette.success?.main || theme.palette.primary.main,
    warning: theme.palette.warning.main,
    info: theme.palette.secondary.main,
    error: theme.palette.error.main,
    neutral: theme.palette.text.secondary,
  }[tone];

  const sizes = {
    sm: { pad: 1.5, radius: 2, valueVar: "h6", iconBox: 36, minH: 96 },
    md: { pad: 2,   radius: 2.5, valueVar: "h5", iconBox: 42, minH: 112 },
    lg: { pad: 2.5, radius: 3, valueVar: "h4", iconBox: 48, minH: 128 },
  }[size];

  if (loading) {
    return (
      <Card elevation={0} sx={{ border: "1px solid", borderColor: "divider", borderRadius: sizes.radius, height: "100%" }}>
        <CardContent sx={{ p: sizes.pad }}>
          <Skeleton width={120} />
          <Skeleton width={100} height={42} />
          <Skeleton width={80} />
        </CardContent>
      </Card>
    );
  }

  const deltaColor =
    delta?.sign === "up"
      ? theme.palette.success?.main || theme.palette.primary.main
      : delta?.sign === "down"
      ? theme.palette.error.main
      : theme.palette.text.secondary;

  return (
    <Card
      elevation={0}
      onClick={onClick}
      sx={{
        height: "100%",                    // <--- clave para igualar alturas
        border: "1px solid",
        borderColor: "divider",
        borderRadius: sizes.radius,
        bgcolor: "background.paper",
        boxShadow: "0 6px 24px rgba(0,0,0,0.06)",
        transition: "transform .15s ease, box-shadow .15s ease",
        cursor: onClick ? "pointer" : "default",
        "&:hover": {
          transform: onClick ? "translateY(-2px)" : "none",
          boxShadow: "0 12px 32px rgba(0,0,0,0.08)",
        },
        ...sx,                              // <--- permite ajustes externos
      }}
    >
      <CardContent sx={{ p: sizes.pad, minHeight: sizes.minH }}>
        <Stack direction="row" spacing={2} alignItems="center">
          {icon && (
            <Box
              sx={{
                width: sizes.iconBox, height: sizes.iconBox, borderRadius: "50%",
                display: "grid", placeItems: "center",
                bgcolor: alpha(toneColor, 0.12), color: toneColor, flexShrink: 0,
              }}
            >
              {icon}
            </Box>
          )}

          <Box sx={{ minWidth: 0 }}>
            <Typography variant="subtitle2" color="text.secondary" sx={{ mb: 0.5 }}>
              {label}
            </Typography>

            <Stack direction="row" alignItems="baseline" spacing={1} sx={{ flexWrap: "wrap" }}>
              <Typography variant={sizes.valueVar} color="text.primary" sx={{ fontWeight: 800 }}>
                {value}
                {suffix && (
                  <Typography component="span" variant="body1" color="text.secondary" sx={{ ml: 0.5, fontWeight: 600 }}>
                    {suffix}
                  </Typography>
                )}
              </Typography>

              {delta && (
                <Box
                  sx={{
                    px: 1, py: 0.25, borderRadius: 999,
                    bgcolor: alpha(deltaColor, 0.12), color: deltaColor,
                    fontSize: 12, fontWeight: 700,
                  }}
                >
                  {delta.sign === "up" ? "↑" : "↓"} {delta.value}%
                </Box>
              )}
            </Stack>

            {helper && (
              <Typography variant="caption" color="text.secondary" sx={{ display: "block", mt: 0.5 }}>
                {helper}
              </Typography>
            )}
          </Box>
        </Stack>
      </CardContent>
    </Card>
  );
}
