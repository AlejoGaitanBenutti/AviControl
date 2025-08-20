// src/features/dashboard/Charts/mini/WeightVsPlanMini.jsx
import React from "react";
import { useTheme, alpha } from "@mui/material/styles";
import { Chip } from "@mui/material";
import MiniChartCard from "./MiniChartCard";
import BaseMiniArea from "./BaseMiniArea";
import { getWeightVsPlan, DAY_LABEL } from "../../../../lib/broilerMocks";

export default function WeightVsPlanMini({
  ageDays = 28,   // edad del lote
  days = 7,
  
  onTrackBand = 2,   // ±2% ok
  warnBand = 4,      // ±4% advertencia
}) {
  const theme = useTheme();

  // Serie: [{ day:'L', pct: +1.2, real: 2100, plan: 2075 }, ...]
  const data = getWeightVsPlan({ ageDays, days });

  // Último valor y delta vs anterior (para el chip)
  const last = data?.[data.length - 1]?.pct ?? null;
  const prev = data?.[data.length - 2]?.pct ?? null;
  const delta = prev != null && last != null ? last - prev : 0;
  const arrow = delta > 0 ? "↑" : delta < 0 ? "↓" : "→";
  const fmtPct = (v) => `${v >= 0 ? "+" : ""}${v.toFixed(1)}%`;

  // Color del chip según desvío
  const absLast = Math.abs(last ?? 0);
  const chipBase =
    absLast <= onTrackBand
      ? theme.palette.success.main
      : absLast <= warnBand
      ? theme.palette.warning.main
      : theme.palette.error.main;

  const chipLabel =
    last != null ? `${fmtPct(last)} ${arrow}` : "—";

  // Dominio Y simétrico alrededor de 0 con pequeño acolchado
  const minPct = Math.min(...data.map((d) => d.pct));
  const maxPct = Math.max(...data.map((d) => d.pct));
  const maxAbs = Math.max(Math.abs(minPct), Math.abs(maxPct));
  const pad = 0.5;
  const yDomain = [-(maxAbs + pad), maxAbs + pad];

  return (
    <MiniChartCard
      title="Peso vs plan (7 días)"
    
      right={
        <Chip
          size="small"
          label={chipLabel}
          variant="outlined"
          sx={{
            bgcolor: alpha(chipBase, 0.12),
            color: chipBase,
            borderColor: alpha(chipBase, 0.45),
          }}
        />
      }
    >
      <BaseMiniArea
        data={data}
        xKey="day"
        yKey="pct"
        unit={undefined}                    // los ticks ya muestran %
        color={theme.palette.primary.main}
        xTicks={7}
        yTicks={5}
        yFmt={(v) => fmtPct(Number(v))}
        yDomain={yDomain}
        xTickFmt={(d) => d}                 // eje: L M X J V S D
        xLabelFmt={(d) => DAY_LABEL[d]}     // tooltip: Lunes, Martes, ...
        tooltipName="% sobre plan"
        refY={0}                            // línea guía en 0 %
        margins={{ top: 12, right: 8, left: 8, bottom: 4 }}
      />
    </MiniChartCard>
  );
}
