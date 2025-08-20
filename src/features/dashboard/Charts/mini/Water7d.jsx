// src/features/dashboard/Charts/mini/Water7d.jsx
import React from "react";
import { useTheme, alpha } from "@mui/material/styles";
import { Chip } from "@mui/material";
import MiniChartCard from "./MiniChartCard";
import BaseMiniArea from "./BaseMiniArea";
import {
  getDailyWaterL,
  getDailyFeedKg,
  DAY_LABEL,
} from "../../../../lib/broilerMocks";

export default function Water7d({
  ageDays = 28,        // edad del lote
  birdsAlive = 15000,  // aves vivas
  tempC = 24,          // temp. ambiente estimada (afecta L/kg)

}) {
  const theme = useTheme();
  const nf = new Intl.NumberFormat("es-AR");

  // Agua total del galpón (L/día) últimos 7 días
  const water = getDailyWaterL({ ageDays, birdsAlive, tempC, days: 7 });

  // % cambio 1er vs último día (por si no podemos calcular ratio)
  const first = water?.[0]?.L ?? 0;
  const last = water?.[water.length - 1]?.L ?? 0;
  const delta = first ? ((last - first) / first) * 100 : 0;

  // Ratio L/kg del último día (más útil que un % para agua)
  const feed = getDailyFeedKg({ ageDays, birdsAlive, days: 7 });
  const lastFeedKg = feed?.[feed.length - 1]?.kg ?? 0;
  const ratio = lastFeedKg ? last / lastFeedKg : null;

  const chipLabel = ratio
    ? `${ratio.toFixed(2)} L/kg`
    : `${delta >= 0 ? "▲" : "▼"} ${Math.abs(delta).toFixed(1)}%`;

  // colchón vertical para que no se corten los extremos
  const yPad = 200;
  const yDomain = [
    (min) => Math.max(0, Math.floor(min - yPad)),
    (max) => Math.ceil(max + yPad),
  ];

  return (
    <MiniChartCard
      title="Consumo de agua (7 días)"

      right={
        <Chip
          size="small"
          label={chipLabel}
          variant="outlined"
          sx={{
            bgcolor: alpha(theme.palette.info.main, 0.12),
            color: theme.palette.info.main,
            borderColor: alpha(theme.palette.info.main, 0.4),
          }}
        />
      }
    >
      <BaseMiniArea
        data={water}
        xKey="day"
        yKey="L"
        unit={undefined}                            // los ticks ya dicen "L"
        color={theme.palette.info.main}
        xTicks={7}
        yTicks={3}
        yFmt={(v) => `${nf.format(Math.round(v))} L`}
        yDomain={yDomain}
        xTickFmt={(d) => d}                         // eje: L M X J V S D
        xLabelFmt={(d) => DAY_LABEL[d]}            // tooltip: Lunes, Martes, ...
        tooltipName="Agua"
        margins={{ top: 12, right: 8, left: 8, bottom: 4 }}
      />
    </MiniChartCard>
  );
}
