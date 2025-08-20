// src/features/dashboard/Charts/mini/MiniChartCard.jsx
import React from "react";
import { Card, CardContent, Typography, Box } from "@mui/material";

// Contenedor visual: El card, borde, padding, titulo, y el "SLOT" a la derecha donde ponemos el chip con el delta
//No sabe de recharts ni de ejes, "SOLO ACOMODA LO QUE METES COMO CHILDREN"
//Nos da consistencia entre todos los "MINI"

export default function MiniChartCard({ title, right, children, height = 240 }) {
  return (
    <Card elevation={0} sx={{ border: "1px solid", borderColor: "divider", height }}>
      <CardContent sx={{ height: "100%", display: "flex", flexDirection: "column", p: 2 }}>
        <Box sx={{ display: "flex", alignItems: "center", mb: 1 }}>
          <Typography variant="subtitle1" sx={{ fontWeight: 700, flex: 1 }}>
            {title}
          </Typography>
          {right || null}
        </Box>
        <Box sx={{ flex: 1, minHeight: 0, minWidth: 0, }}>{children}</Box>
      </CardContent>
    </Card>
  );
}
