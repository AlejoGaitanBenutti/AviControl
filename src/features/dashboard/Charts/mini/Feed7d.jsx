// src/features/dashboard/Charts/mini/Feed7d.jsx
import React from "react";
import { useTheme, alpha } from "@mui/material/styles";
import { Chip } from "@mui/material";
import MiniChartCard from "./MiniChartCard";
import BaseMiniArea from "./BaseMiniArea";
import { getDailyFeedKg, getDailyWaterL, DAY_LABEL } from "../../../../lib/broilerMocks";

export default function Feed7d({
  ageDays = 28,        // edad del lote (ejemplo)
  birdsAlive = 15000,  // aves vivas en el galpón
      
}) {
  const theme = useTheme();
  const nf = new Intl.NumberFormat("es-AR");

  // Datos realistas desde los mocks
  const data = getDailyFeedKg({ ageDays, birdsAlive, days: 7 });

  // Delta 7d (primer vs último día)
  const first = data?.[0]?.kg ?? 0;
  const last  = data?.[data.length - 1]?.kg ?? 0;
  const delta = first ? ((last - first) / first) * 100 : 0;
  const deltaLabel = `${delta >= 0 ? "▲" : "▼"} ${Math.abs(delta).toFixed(1)}%`;

  // Acolchado vertical para que no se corten los valores altos/bajos
  const yPad = 120;
  const yDomain = [
    (dataMin) => Math.floor(dataMin - yPad),
    (dataMax) => Math.ceil(dataMax + yPad),
  ];

  return (
    <MiniChartCard
      title="Consumo de alimentos (7 días)"
     
      right={
        <Chip
          size="small"
          label={deltaLabel}
          color={delta >= 0 ? "success" : "error"}
          variant="outlined"
          sx={{
            bgcolor: alpha(
              delta >= 0 ? theme.palette.success.main : theme.palette.error.main,
              0.12
            ),
          }}
        />
      }
    >
      <BaseMiniArea
        data={data}
        xKey="day"
        yKey="kg"
        unit={undefined}                 // limpiamos la etiqueta lateral (ya ponemos "kg" en los ticks)
        color={theme.palette.success.main}
        xTicks={7}
        yTicks={3}
        yFmt={(v) => `${nf.format(Math.round(v))} kg`}
        yDomain={yDomain}
        xTickFmt={(d) => d}              // eje X: L M X J V S D
        xLabelFmt={(d) => DAY_LABEL[d]}  // tooltip: Lunes, Martes, ...
        tooltipName="Alimento"
        margins={{ top: 12, right: 8, left: 8, bottom: 4 }}
      />
    </MiniChartCard>
  );
}
