// Muestra los datos de los Eje x , Y, podemos colocarle kg-dias, litros-dias, etc... Para poder relacionar los datos.

import React from "react";
import { useTheme, alpha } from "@mui/material/styles";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ReferenceLine,
} from "recharts";

// Grafico RESULABLE, contiene el "RESPONSIVECONTAINER" y "areaChart" -- Ejes, Grid, Tooltip, gradient, etc
//Aca se configura el comportamiento del CHART (formas, ticks, paddings, lineas de referencias)

/**
 * Mini Area con ejes densos y unidad.
 * Props:
 *  - data        [{ x:..., y:... }]
 *  - xKey        (default 'x')
 *  - yKey        (default 'y')
 *  - color       (CSS color)
 *  - unit        (string, p.ej. 'kg/día', 'L/día', 'ICA')
 *  - yDomain     (array | 'auto')
 *  - yTicks      (int)  // 3 es buen default
 *  - xTicks      (int)  // 4–7 según el caso
 *  - xFmt, yFmt  (formatters opcionales)
 *  - refY        (número) // línea guía opcional (meta, umbral, etc.)
 */
export default function BaseMiniArea({
  data,
  xKey = "x",
  yKey = "y",
  color,
  unit,
  yDomain = "auto",
  yTicks = 3,
  xTicks = 4,
  xFmt,
  yFmt,
  xTickFmt,        // NUEVO: solo eje
  xLabelFmt,       // NUEVO: solo tooltip
  tooltipName,     // NUEVO: nombre de la serie en el tooltip
  refY,
  margins={top: 18, right: 10, left: 8, bottom: 4 }
}) {
  const theme = useTheme();
  const stroke = color || theme.palette.primary.main;
  const fill = alpha(stroke, 0.25);


    const _xTickFmt = xTickFmt ?? xFmt;
  const _xLabelFmt = xLabelFmt ?? xFmt;

  const gradId = React.useId ? React.useId() : `miniFill-${yKey}`;


  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={data} margin={margins}>
        <defs>
          <linearGradient id={gradId} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={stroke} stopOpacity={0.35} />
            <stop offset="100%" stopColor={stroke} stopOpacity={0} />
          </linearGradient>
        </defs>

        <CartesianGrid
          strokeDasharray="3 3"
          stroke={alpha(theme.palette.text.secondary, 0.15)}
          vertical={true}
        />

        <XAxis
          dataKey={xKey}
          tickCount={xTicks}
          tickLine={false}
          axisLine={false}
          tickMargin={4}
          tick={{ fontSize: 11, fill: theme.palette.text.secondary }}
           tickFormatter={xTickFmt || xFmt} 
        />

        <YAxis
          domain={yDomain}
          tickCount={yTicks}
          width={34}                 // deja algo de espacio para los ticks
          tickLine={true}
          axisLine={false}
          tick={{ fontSize: 11, fill: theme.palette.text.secondary }}
          tickFormatter={yFmt}
          
          
         
        />

        {refY != null && (
          <ReferenceLine
            y={refY}
            stroke={alpha(theme.palette.text.primary, 0.4)}
            strokeDasharray="4 4"
          />
        )}

        <Tooltip
          contentStyle={{ borderRadius: 10, borderColor: theme.palette.divider }}
          labelStyle={{ color: theme.palette.text.secondary }}
          formatter={(v) => [yFmt ? yFmt(v) : v, tooltipName ?? ""]}
          labelFormatter={(l) => (_xLabelFmt ? _xLabelFmt(l) : l)}
        />

        <Area
          type="monotone"
          dataKey={yKey}
          stroke={stroke}
          strokeWidth={2}
          fill="url(#${gradId})"
          dot={true}
          activeDot={{ r: 8 }}
        />
      </AreaChart>
    </ResponsiveContainer>
  );
}
