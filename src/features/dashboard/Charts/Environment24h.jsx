// src/features/dashboard/Charts/Environment24h.jsx
import React from "react";
import { useTheme, alpha } from "@mui/material/styles";
import { Card, CardContent, Typography, Box } from "@mui/material";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceArea,
  ReferenceLine,
} from "recharts";

// Mock de ejemplo (reemplazá por datos reales de tu API)
const mock = [
  { ts: "01:00", temp: 26.2, hum: 64 },
  { ts: "03:00", temp: 25.7, hum: 66 },
  { ts: "05:00", temp: 24.9, hum: 68 },
  { ts: "07:00", temp: 23.2, hum: 72 },
  { ts: "09:00", temp: 27.8, hum: 61 },
  { ts: "11:00", temp: 29.4, hum: 58 },
  { ts: "13:00", temp: 30.1, hum: 55 },
  { ts: "15:00", temp: 28.6, hum: 57 },
  { ts: "17:00", temp: 27.1, hum: 60 },
  { ts: "19:00", temp: 25.9, hum: 63 },
  { ts: "21:00", temp: 24.5, hum: 66 },
  { ts: "23:00", temp: 23.8, hum: 69 },
];

export default function Environment24h({
  data = mock,
  comfort = { min: 18, max: 28 },
  height = 420,
}) {
  const theme = useTheme();

  // Reducimos cantidad de etiquetas en el eje X (≈6 marcas)
  const ticksX = React.useMemo(() => {
    if (!data?.length) return [];
    const labels = data.map((d) => d.ts);
    const desired = 6;
    const step = Math.max(1, Math.floor(labels.length / desired));
    const t = [];
    for (let i = 0; i < labels.length; i += step) t.push(labels[i]);
    if (t[t.length - 1] !== labels[labels.length - 1]) {
      t.push(labels[labels.length - 1]);
    }
    return t;
  }, [data]);

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        // CLAVE para que ocupe el 100% del grid item (y éste reparta 50/50):
        flex: 1,
        width: "100%",
        maxWidth: "none",
        height,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardContent
        sx={{
          flex: 1,               // llena el alto del Card
          display: "flex",
          flexDirection: "column",
          minWidth: 0,           // permite shrink sin desbordes
          p: 2,
        }}
      >
        <Typography
          variant="h6"
          sx={{ mb: 1.5, fontWeight: 700, textAlign: "center" }}
        >
          Ambiente (últimas 24 h)
        </Typography>

        <Box sx={{ flex: 1, minHeight: 0, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={data} margin={{ top: 8, right: 28, left: 28, bottom: 20 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={alpha(theme.palette.text.secondary, 0.18)}
              />

              <XAxis
                dataKey="ts"
                ticks={ticksX}
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickMargin={10}
              />

              {/* Eje izquierdo: Temperatura (verde) */}
              <YAxis
                yAxisId="left"
                width={56} // igual al derecho para centrar el plot
                domain={["dataMin - 1", "dataMax + 1"]}
                stroke={theme.palette.primary.main}
                tick={{
                  fill: theme.palette.primary.main,
                  fontWeight: 600,
                  fontSize: 12,
                }}
                tickFormatter={(v) => `${v} °C`}
                tickLine={false}
                axisLine={false}
                tickMargin={0}
                label={{
                  value: "°C",
                  angle: 0,
                  position: "insideLeft",
                  fill: theme.palette.primary.main,
                  fontWeight: 700,
                }}
              />

              {/* Eje derecho: Humedad (azul) */}
              <YAxis
                yAxisId="right"
                width={56}
                orientation="right"
                domain={[0, 100]}
                stroke={theme.palette.secondary.main}
                tick={{
                  fill: theme.palette.secondary.main,
                  fontWeight: 600,
                  fontSize: 12,
                }}
                tickFormatter={(v) => `${v}%`}
                tickLine={false}
                axisLine={false}
                tickMargin={0}
                label={{
                  value: "%",
                  angle: 0,
                  position: "insideRight",
                  fill: theme.palette.secondary.main,
                  fontWeight: 700,
                }}
              />

              {/* Banda de confort térmico */}
              <ReferenceArea
                yAxisId="left"
                y1={comfort.min}
                y2={comfort.max}
                fill={alpha(theme.palette.primary.main, 0.08)}
                strokeOpacity={0}
              />
              {/* Líneas punteadas min/max confort */}
              <ReferenceLine
                yAxisId="left"
                y={comfort.min}
                stroke={theme.palette.primary.main}
                strokeDasharray="4 4"
              />
              <ReferenceLine
                yAxisId="left"
                y={comfort.max}
                stroke={theme.palette.primary.main}
                strokeDasharray="4 4"
              />

              <Tooltip
                contentStyle={{ borderRadius: 12, borderColor: theme.palette.divider }}
                labelStyle={{ color: theme.palette.text.secondary }}
                formatter={(val, name) =>
                  name === "Humedad" ? [`${val}%`, name] : [`${val} °C`, name]
                }
                labelFormatter={(l) => `Hora ${l}`}
              />

              <Legend verticalAlign="bottom" align="center" height={24} wrapperStyle={{ paddingTop: 8 }} />

              <Line
                yAxisId="left"
                type="monotone"
                dataKey="temp"
                name="Temperatura"
                stroke={theme.palette.primary.main}
                strokeWidth={2.4}
                dot={false}
                activeDot={{ r: 5 }}
                animationDuration={400}
              />
              <Line
                yAxisId="right"
                type="monotone"
                dataKey="hum"
                name="Humedad"
                stroke={theme.palette.secondary.main}
                strokeWidth={2.4}
                dot={false}
                activeDot={{ r: 5 }}
                animationDuration={400}
              />
            </LineChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
