// src/features/dashboard/Charts/MortalityDaily.jsx
import React from "react";
import { useTheme, alpha } from "@mui/material/styles";
import { Card, CardContent, Typography, Box } from "@mui/material";
import {
  ResponsiveContainer,
  ComposedChart,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  Bar,
  Line,
  ReferenceLine,
} from "recharts";

// Mock (reemplazá por tu API: últimos 14 días)
const mock = [
  { day: "01", mort: 2 },
  { day: "02", mort: 0 },
  { day: "03", mort: 1 },
  { day: "04", mort: 4 },
  { day: "05", mort: 2 },
  { day: "06", mort: 5 },
  { day: "07", mort: 3 },
  { day: "08", mort: 1 },
  { day: "09", mort: 0 },
  { day: "10", mort: 2 },
  { day: "11", mort: 3 },
  { day: "12", mort: 6 },
  { day: "13", mort: 2 },
  { day: "14", mort: 1 },
];

export default function MortalityDaily({
  data = mock,
  height = 420,
  threshold = 5,   // umbral (aves/día)
  showAvg = true,  // media móvil 3 días
}) {
  const theme = useTheme();

  const withAvg = React.useMemo(() => {
    if (!showAvg) return data;
    return data.map((d, i) => {
      const w = data.slice(Math.max(0, i - 2), i + 1);
      const avg = w.reduce((s, x) => s + x.mort, 0) / w.length;
      return { ...d, avg: Number(avg.toFixed(2)) };
    });
  }, [data, showAvg]);

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        flex: 1,            // <- se estira igual que su vecino
        width: "100%",
        maxWidth: "none",
        height,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardContent
        sx={{
          flex: 1,
          display: "flex",
          flexDirection: "column",
          p: 2,
          minWidth: 0,
        }}
      >
        <Typography variant="h6" sx={{ mb: 1.5, fontWeight: 700, textAlign: "center" }}>
          Mortalidad diaria
        </Typography>

        <Box sx={{ flex: 1, minHeight: 0, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <ComposedChart data={withAvg} margin={{ top: 8, right: 20, left: 16, bottom: 16 }}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke={alpha(theme.palette.text.secondary, 0.18)}
              />

              <XAxis
                dataKey="day"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
              />

              <YAxis
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                domain={[0, (dataMax) => Math.max(dataMax, threshold) + 1]}
              />

              <Tooltip
                contentStyle={{ borderRadius: 12, borderColor: theme.palette.divider }}
                labelStyle={{ color: theme.palette.text.secondary }}
                formatter={(val, name) =>
                  name === "Media móvil" ? [val, name] : [`${val} aves`, name]
                }
                labelFormatter={(l) => `Día ${l}`}
              />

              <Legend verticalAlign="bottom" align="center" height={24} wrapperStyle={{ paddingTop: 8 }} />

              {/* Umbral */}
              <ReferenceLine
                y={threshold}
                stroke={theme.palette.error.main}
                strokeDasharray="4 4"
                label={{
                  value: `Umbral ${threshold}`,
                  position: "top",
                  fill: theme.palette.error.main,
                  fontSize: 12,
                }}
              />

              {/* Barras de mortalidad */}
              <Bar
                dataKey="mort"
                name="Bajas"
                barSize={20}
                radius={[6, 6, 0, 0]}
                fill={alpha(theme.palette.error.main, 0.35)}
                stroke={theme.palette.error.main}
              />

              {/* Media móvil 3 días */}
              {showAvg && (
                <Line
                  type="monotone"
                  dataKey="avg"
                  name="Medios móviles"
                  stroke={theme.palette.warning.main}
                  strokeWidth={2.2}
                  dot={false}
                  activeDot={{ r: 4 }}
                />
              )}
            </ComposedChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
