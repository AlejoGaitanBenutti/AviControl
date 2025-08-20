import React from "react";
import { useTheme, alpha } from "@mui/material/styles";
import { Card, CardContent, Typography, Box } from "@mui/material";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ReferenceLine,
} from "recharts";

// Mock de ejemplo (reemplazá por datos reales)
const mock = [
  { d: "Lun", v: 1.10 },
  { d: "Mar", v: 1.05 },
  { d: "Mié", v: 1.18 },
  { d: "Jue", v: 1.12 },
  { d: "Vie", v: 1.22 },
  { d: "Sáb", v: 1.19 },
  { d: "Dom", v: 1.25 },
];

/**
 * Mini chart: Consumo de alimentos (7 días)
 *
 * Props:
 * - data: [{ d: "Lun", v: 1.10 }, ...]
 * - height: number (default 240)
 * - unit: string (default "kg/ave")
 * - title: string
 * - showAvg: boolean (default true) => media móvil simple 3 días
 * - target: number | null => dibuja línea objetivo si se pasa
 */
export default function FeedConsumption7d({
  data = mock,
  height = 240,
  unit = "kg/ave",
  title = "Consumo de alimentos (7 días)",
  showAvg = true,
  target = null,
}) {
  const theme = useTheme();
  const gid = React.useId ? React.useId() : "feed-consumption";

  const withAvg = React.useMemo(() => {
    if (!showAvg) return data;
    return data.map((d, i) => {
      const win = data.slice(Math.max(0, i - 2), i + 1);
      const avg = win.reduce((s, x) => s + (x.v ?? 0), 0) / win.length;
      return { ...d, avg: Number(avg.toFixed(3)) };
    });
  }, [data, showAvg]);

  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        height,
        width: 1,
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
        <Typography variant="subtitle1" sx={{ fontWeight: 700, mb: 1 }}>
          {title}
        </Typography>

        <Box sx={{ flex: 1, minHeight: 0, minWidth: 0 }}>
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={withAvg} margin={{ top: 8, right: 12, left: 8, bottom: 8 }}>
              <defs>
                <linearGradient id={`${gid}-fill`} x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={theme.palette.primary.main} stopOpacity={0.4} />
                  <stop offset="100%" stopColor={theme.palette.primary.main} stopOpacity={0.05} />
                </linearGradient>
              </defs>

              <CartesianGrid
                strokeDasharray="3 3"
                stroke={alpha(theme.palette.text.secondary, 0.15)}
                vertical={false}
              />

              <XAxis
                dataKey="d"
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickMargin={6}
              />

              <YAxis
                width={36}
                tick={{ fill: theme.palette.text.secondary, fontSize: 12 }}
                tickLine={false}
                axisLine={false}
                tickFormatter={(v) => `${v.toFixed(2)}`}
              />

              {target != null && (
                <ReferenceLine
                  y={target}
                  stroke={theme.palette.success.main}
                  strokeDasharray="4 4"
                  label={{
                    value: `Objetivo ${target} ${unit}`,
                    position: "top",
                    fill: theme.palette.success.main,
                    fontSize: 12,
                  }}
                />
              )}

              <Tooltip
                contentStyle={{
                  borderRadius: 12,
                  borderColor: theme.palette.divider,
                }}
                labelStyle={{ color: theme.palette.text.secondary }}
                formatter={(val, name) =>
                  name === "Media móvil"
                    ? [val, "Media móvil"]
                    : [`${Number(val).toFixed(3)} ${unit}`, "Consumo"]
                }
                labelFormatter={(l) => `Día ${l}`}
              />

              {/* Área principal */}
              <Area
                type="monotone"
                dataKey="v"
                name="Consumo"
                stroke={theme.palette.primary.main}
                strokeWidth={2.2}
                fill={`url(#${gid}-fill)`}
                dot={false}
                activeDot={{ r: 4 }}
                animationDuration={350}
              />

              {/* Media móvil (opcional) */}
              {showAvg && (
                <Area
                  type="monotone"
                  dataKey="avg"
                  name="Media móvil"
                  stroke={theme.palette.info.main}
                  strokeWidth={2}
                  fill="none"
                  dot={false}
                  activeDot={{ r: 3 }}
                />
              )}
            </AreaChart>
          </ResponsiveContainer>
        </Box>
      </CardContent>
    </Card>
  );
}
