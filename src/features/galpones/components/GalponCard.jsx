import React from "react";
import {
  Card, CardContent, CardHeader, Box, Grid, Typography, Chip, LinearProgress,
  IconButton, Divider, Button, Paper
} from "@mui/material";
import SettingsIcon from "@mui/icons-material/Settings";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import ThermostatIcon from "@mui/icons-material/Thermostat";
import OpacityIcon from "@mui/icons-material/Opacity";
import WarningAmberIcon from "@mui/icons-material/WarningAmber";
import { alpha } from "@mui/material/styles";
import useHumiditySSE from "../hooks/useHumiditySSE";
import useTemperatureSSE from "../hooks/useTemperatureSSE";

// Etiquetas por estado general (manual)
const estadoMeta = {
  NORMAL:  { color: "success", label: "NORMAL"  },
  ALERTA:  { color: "warning", label: "ALERTA"  },
  CRITICO: { color: "error",   label: "CRÍTICO" },
};

// ---------- Umbrales (ajustá a tu realidad) ----------
const TEMP = { okMin: 20, okMax: 30, warnMin: 18, warnMax: 32 }; // °C
const HUM  = { okMin: 50, okMax: 70, warnMin: 45, warnMax: 75 }; // %

function band(value, { okMin, okMax, warnMin, warnMax }) {
  if (value == null) return "neutral";
  if (value < warnMin || value > warnMax) return "danger";
  if (value < okMin   || value > okMax)  return "warn";
  return "ok";
}
function bandToColor(b) {
  return b === "danger" ? "error" : b === "warn" ? "warning" : b === "ok" ? "success" : "default";
}
function pickAccentColor(estadoColor, tempBand, humBand) {
  // Prioridad: error > warning > estado > success
  const sensorLevel = (c) => (c === "error" ? 3 : c === "warning" ? 2 : c === "success" ? 1 : 0);
  const tempColor = bandToColor(tempBand);
  const humColor  = bandToColor(humBand);
  const best = [tempColor, humColor, estadoColor].sort((a, b) => sensorLevel(b) - sensorLevel(a))[0];
  return best === "default" ? "success" : best;
}

export default function GalponCard({
  id, nombre, dias, supervisor, estado,
  aves, pesoPromedioKg, variacionPesoPct, ica, mortalidadPct, eficienciaPct,
  temperaturaC, humedadPct, sseHumidityUrl, sseTemperatureUrl,
  alerts = [] // ej: ["Temperatura alta", "Consumo agua bajo"]
}) {
  //  lives VALUES por SSE (si hay URL)
    const liveHum = useHumiditySSE(sseHumidityUrl);
    const liveTemp = useTemperatureSSE(sseTemperatureUrl);

// si hay dato en vivo, úsalo; sino, usa el mock
  const humValue = liveHum ?? humedadPct;
    const tempValue = liveTemp ?? temperaturaC;


  // Bands y colores
  const tempBand = band(tempValue, TEMP);
  const humBand  = band(humValue, HUM);

  const meta = estadoMeta[estado] ?? estadoMeta.NORMAL;
  const accent = pickAccentColor(meta.color, tempBand, humBand); // success | warning | error

  // Porcentaje normalizado para barras
  const tempPct = tempValue == null
    ? 0
    : Math.max(0, Math.min(100, ((tempValue - TEMP.warnMin) / (TEMP.warnMax - TEMP.warnMin)) * 100));

  const humPct = humValue != null
    ? Math.max(0, Math.min(100, humValue))
    : 0;

  return (
    <Card
      sx={(t) => {
        const c = t.palette[accent].main;
        return {
          position: "relative",
          overflow: "hidden",
          borderRadius: 3,
          boxShadow: t.shadows[2],
          border: "1px solid",
          borderColor: alpha(c, 0.35),
          transition: "transform .15s ease, box-shadow .15s ease",
          minHeight: 300, // <-- más alta
          "&:hover": { boxShadow: t.shadows[6], transform: "translateY(-2px)" },
          // barra/acento lateral (estilo de tu captura)
          "&::before": {
            content: '""',
            position: "absolute",
            top: 0, bottom: 0, left: 0,
            width: 6,
            backgroundColor: c,
          },
        };
      }}
    >
      <CardHeader
        title={
          <Box display="flex" alignItems="center" gap={1.2}>
            <Typography variant="h6" fontWeight={800}>{nombre}</Typography>
            <Chip size="small" label={id} variant="outlined" />
            <Chip
              size="small"
              label={meta.label}
              sx={(t) => ({
                fontWeight: 700,
                bgcolor: alpha(t.palette[meta.color].main, 0.12),
                color: t.palette[meta.color].main,
                borderColor: alpha(t.palette[meta.color].main, 0.24),
              })}
              variant="outlined"
            />
          </Box>
        }
        subheader={`${dias} días • Supervisor: ${supervisor}`}
       
      />

      <CardContent sx={{ pt: 1.5 }}>
        {/* KPIs superiores (tarjetitas suaves como tu diseño) */}
        <Grid container spacing={1.5}>
          <Kpi
            title="Aves Activas"
            main={aves.actuales.toLocaleString("es-AR")}
            sub={`de ${aves.capacidad.toLocaleString("es-AR")}`}
          />
          <Kpi
            title="Peso Promedio"
            main={`${pesoPromedioKg.toFixed(2)} kg`}
            chip={{
              label: `${variacionPesoPct >= 0 ? "↑" : "↓"} ${Math.abs(variacionPesoPct).toFixed(1)}%`,
              color: variacionPesoPct >= 0 ? "success" : "error",
            }}
          />
          <Kpi title="ICA" main={ica.toFixed(2)} />
          <Kpi title="Mortalidad" main={`${mortalidadPct.toFixed(1)}%`} />
          <Kpi title="Eficiencia" main={`${eficienciaPct.toFixed(1)}%`} />
        </Grid>

        <Divider sx={{ my: 1.5 }} />

        {/* Ambiente: Temperatura y Humedad */}
        <Grid container spacing={2}>
          {/* Temperatura */}
          <Grid item xs={12} md={6}>
            <Box display="flex" alignItems="center"  gap={1} mb={0.75}>
              <ThermostatIcon fontSize="small" />
              <Typography variant="body2">Temperatura</Typography>
              <Box flex={1} />
              <Chip
                size="small"
                label={tempValue != null ? `${tempValue.toFixed(1)} °C` : "—"} // si hay valor convierte el tempValue a string con 1 decimal  y le agrega grados simbolo
                sx={(t) => ({
                  bgcolor: alpha(t.palette[bandToColor(tempBand) === "default" ? "grey" : bandToColor(tempBand)].main, 0.12),
                  color: t.palette[bandToColor(tempBand) === "default" ? "text.primary" : bandToColor(tempBand)].main,
                  fontWeight: 700,
                })}
                variant="outlined"
              />
            </Box>
            <LinearProgress
              variant="determinate"
              value={tempPct}
              sx={(t) => {
                const col = t.palette[bandToColor(tempBand) === "default" ? "grey" : bandToColor(tempBand)].main;
                return {
                  height: 10, borderRadius: 999,
                  bgcolor: alpha(col, 0.15),
                  "& .MuiLinearProgress-bar": { backgroundColor: col, borderRadius: 999 },
                };
              }}
            />
          </Grid>

          {/* Humedad */}
          <Grid item xs={12} md={6}>
            <Box display="flex" alignItems="center" gap={1} mb={0.75}>
              <OpacityIcon fontSize="small" />
              <Typography variant="body2">Humedad</Typography>
              <Box flex={1} />
              <Chip
                size="small"
                icon={
                  humBand === "warn" || humBand === "danger" ? <WarningAmberIcon /> : undefined
                }
                label={humValue != null ? `${humValue.toFixed(0)} %` : "—"}
                sx={(t) => {
                  const col = t.palette[bandToColor(humBand) === "default" ? "grey" : bandToColor(humBand)].main;
                  return {
                    fontWeight: 700,
                    bgcolor: alpha(col, 0.12),
                    color: bandToColor(humBand) === "default" ? t.palette.text.primary : col,
                    "& .MuiChip-icon": { color: col },
                  };
                }}
                variant="outlined"
              />
            </Box>
            <LinearProgress
              variant="determinate"
              value={humPct}
              sx={(t) => {
                const col = t.palette[bandToColor(humBand) === "default" ? "grey" : bandToColor(humBand)].main;
                return {
                  height: 10, borderRadius: 999,
                  bgcolor: alpha(col, 0.15),
                  "& .MuiLinearProgress-bar": { backgroundColor: col, borderRadius: 999 },
                };
              }}
            />
          </Grid>
        </Grid>

        {/* Panel de alertas activas (opcional) */}
        {alerts.length > 0 && (
          <Paper
            variant="outlined"
            sx={(t) => ({
              mt: 1.75,
              p: 1.5,
              borderRadius: 2,
              bgcolor: alpha(t.palette.warning.main, 0.08),
              borderColor: alpha(t.palette.warning.main, 0.3),
            })}
          >
            <Box display="flex" alignItems="center" gap={1} mb={0.5}>
              <WarningAmberIcon fontSize="small" />
              <Typography variant="subtitle2">Alertas Activas</Typography>
            </Box>
            <Box component="ul" sx={{ m: 0, pl: 3 }}>
              {alerts.map((a, i) => (
                <li key={i}>
                  <Typography variant="body2">{a}</Typography>
                </li>
              ))}
            </Box>
          </Paper>
        )}

        {/* Footer acciones */}
        <Box display="flex" alignItems="center" gap={1.5} mt={2}>
          <Button
            variant="outlined"
            size="small"
            startIcon={<VisibilityOutlinedIcon />}
            sx={{ borderRadius: 2 }}
          >
            Ver Detalles
          </Button>
          <Box flex={1} />
          <IconButton size="small" aria-label="configurar">
            <SettingsIcon />
          </IconButton>
        </Box>
      </CardContent>
    </Card>
  );
}

/* ---------- Subcomponente KPI ---------- */
function Kpi({ title, main, sub, chip }) {
  return (
    <Grid item xs={12} sm={6} md={4} lg={2.4}>
      <Box
        sx={(t) => ({
          p: 1.25,
          borderRadius: 2,
          bgcolor: alpha(t.palette.grey[500], 0.06),
          border: "1px solid",
          borderColor: alpha(t.palette.grey[500], 0.18),
        })}
      >
        <Typography variant="caption" color="text.secondary">{title}</Typography>
        <Box display="flex" alignItems="baseline" gap={1} mt={0.25}>
          <Typography variant="h6" fontWeight={800}>{main}</Typography>
          {chip && (
            <Chip size="small" label={chip.label} color={chip.color} variant="outlined" />
          )}
        </Box>
        {sub && (
          <Typography variant="body2" color="text.secondary">{sub}</Typography>
        )}
      </Box>
    </Grid>
  );
}
