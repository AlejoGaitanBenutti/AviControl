// src/features/dashboard/Overview.jsx
import React from "react";
import { Box, Card, CardContent, Typography } from "@mui/material";
import KpiCard from "./KpiCard";
import MonitorWeightIcon from "@mui/icons-material/MonitorWeight";
import SpeedIcon from "@mui/icons-material/Speed";
import VaccinesIcon from "@mui/icons-material/Vaccines";
import NotificationsActiveIcon from "@mui/icons-material/NotificationsActive";
import Environment24h from "./Charts/Environment24h";
import MortalityDaily from "./Charts/MortalityDaily";
//  minis:
import Water7d from "./Charts/mini/Water7d";
import ICATrend from "./Charts/mini/ICATrend";
import WeightVsPlanMini from "./Charts/mini/WeightVsPlanMini";
import Feed7d from "./Charts/mini/Feed7d";


import {
  ResponsiveContainer,
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

// --- sparkline de ejemplo para que veas la UI funcionando ---
const demo = [
  { x: "L", v: 12 }, { x: "M", v: 18 }, { x: "X", v: 14 }, { x: "J", v: 19 },
  { x: "V", v: 16 }, { x: "S", v: 22 }, { x: "D", v: 20 },
];
function MiniSparkline() {
  return (
    <ResponsiveContainer width="100%" height="100%">
      <AreaChart data={demo} margin={{ top: 8, right: 8, left: 0, bottom: 8 }}>
        <defs>
          <linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopOpacity={0.35} stopColor="#1976d2" />
            <stop offset="100%" stopOpacity={0} stopColor="#1976d2" />
          </linearGradient>
        </defs>
        <XAxis dataKey="x" hide />
        <YAxis hide />
        <Tooltip />
        <Area type="monotone" dataKey="v" stroke="#1976d2" fill="url(#g)" />
      </AreaChart>
    </ResponsiveContainer>
  );
}

// Card compacta reutilizable para los minigráficos
function MiniChartCard({ title, children, height = 240 }) {
  return (
    <Card
      elevation={0}
      sx={{
        border: "1px solid",
        borderColor: "divider",
        height,
        display: "flex",
        flexDirection: "column",
      }}
    >
      <CardContent sx={{ flex: 1, display: "flex", flexDirection: "column", p: 2, minWidth: 0 }}>
        <Typography variant="h6" sx={{ mb: 1, fontWeight: 700 }}>
          {title}
        </Typography>
        <Box sx={{ flex: 1, minHeight: 0, minWidth: 0 }}>{children}</Box>
      </CardContent>
    </Card>
  );
}

export default function Overview() {
  const data = {
    pesoPromedio: { value: 2150, suffix: " gramos", delta: { sign: "up", value: 3.1 }, helper: "vs ayer" },
    ica:          { value: 1.67, helper: "meta 1.60–1.70" },
    mortalidad:   { value: 2.4, suffix: " %", helper: "acumulada" },
    alertas:      { value: 3, helper: "1 crítica · 2 medias" },
  };

  const cards = [
    { label: "Peso promedio",   icon: <MonitorWeightIcon/>,       tone: "primary",  props: data.pesoPromedio },
    { label: "ICA",             icon: <SpeedIcon/>,               tone: "info",     props: data.ica },
    { label: "Mortalidad",      icon: <VaccinesIcon/>,            tone: "error",    props: data.mortalidad },
    { label: "Alertas activas", icon: <NotificationsActiveIcon/>, tone: "warning",  props: data.alertas },
  ];

  return (
    <>
      {/* KPIs */}
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", md: "repeat(4, 1fr)" },
          gap: 2,
        }}
      >
        {cards.map((k, i) => (
          <KpiCard key={i} label={k.label} icon={k.icon} tone={k.tone} size="md" {...k.props} />
        ))}
      </Box>

      {/* Fila principal 50/50 */}
      <Box
        sx={{
          mt: 2,
          display: "flex",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          alignItems: "stretch",
          width: "100%",
        }}
      >
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Environment24h height={420} />
        </Box>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <MortalityDaily height={420} />
        </Box>
      </Box>

      {/* Fila de minigráficos "full-bleed" (ocupa más ancho que la fila de arriba) */}
      <Box
        sx={{
          mt: 2,
          
          width:"100%",
          
        }}
      >
        <Box
          sx={{
            mt: 2,
            mb:2,
            display: "grid",
            
            height:"250px",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)", lg: "repeat(4, 1fr)" },
            alignItems: "stretch",
            width: "100%",
          }}
        >
          {/* 1) Alimento 7d (tu componente actual) */}
          <Feed7d /> 
          <Water7d />
          <ICATrend />
          <WeightVsPlanMini />
          {/* Dejar un cuarto slot para el de alimento (o lo que falte) */}
        </Box>
      </Box>
    </>
  );
}
