// src/features/dashboard/Charts/mini/ICATrend.jsx
import React from "react";
import { useTheme, alpha } from "@mui/material/styles";
import { Chip } from "@mui/material";
import MiniChartCard from "./MiniChartCard";
import BaseMiniArea from "./BaseMiniArea";
import { getICATrend, DAY_LABEL } from "../../../../lib/broilerMocks";

export default function ICATrend({
  lastFcr = 1.67, // punto de partida aproximado
  days = 7,

  metaMin = 1.60,
  metaMax = 1.70,
}) {
  const theme = useTheme();

  // Serie (FCR más bajo = mejor)
  const data = getICATrend({ lastFcr, days }); // -> [{ day: 'L', fcr: 1.68 }, ...]

  const last = data?.[data.length - 1]?.fcr ?? null;
  const prev = data?.[data.length - 2]?.fcr ?? null;
  const delta = prev != null && last != null ? last - prev : 0;
  const arrow = delta > 0 ? "↑" : delta < 0 ? "↓" : "→";

  // Estado vs meta
  const inBand = last != null && last >= metaMin && last <= metaMax;
  const nearBand = last != null && last > metaMax && last <= metaMax + 0.05;

  const chipColor = inBand
    ? theme.palette.success.main
    : nearBand
    ? theme.palette.warning.main
    : theme.palette.error.main;

  const chipLabel =
    last != null ? `${last.toFixed(2)} ICA ${arrow}` : "—";

  // Escala Y con pequeño colchón
  const yPad = 0.05;
  const yDomain = [
    (min) => Math.max(0, Number((min - yPad).toFixed(2))),
    (max) => Number((max + yPad).toFixed(2)),
  ];

  return (
    <MiniChartCard
      title="ICA (últimos 7 días)"
      right={
        <Chip
          size="small"
          label={chipLabel}
          variant="outlined"
          sx={{
            bgcolor: alpha(chipColor, 0.12),
            color: chipColor,
            borderColor: alpha(chipColor, 0.45),
          }}
        />
      }
    >
      <BaseMiniArea
        data={data}
        xKey="day"
        yKey="fcr"
        unit={undefined}                       // sin label lateral; los ticks van con 2 decimales
        color={theme.palette.info.main}
        xTicks={7}
        yTicks={4}
        yFmt={(v) => Number(v).toFixed(2)}
        yDomain={yDomain}
        xTickFmt={(d) => d}                    // eje: L M X J V S D
        xLabelFmt={(d) => DAY_LABEL[d]}        // tooltip: Lunes, Martes, ...
        tooltipName="ICA"
        refY={(metaMin + metaMax) / 2}         // línea guía en 1.65
        margins={{ top: 12, right: 8, left: 8, bottom: 4 }}
      />
    </MiniChartCard>
  );
}
