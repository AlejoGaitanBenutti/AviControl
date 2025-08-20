import React from "react";
import {
  Container, Grid, Typography, TextField,
  ToggleButton, ToggleButtonGroup
} from "@mui/material";
import GalponCard from "../features/galpones/components/GalponCard";
import { GALPONES } from "../features/galpones/data/galponesMock";
import { buildAlerts } from "../features/galpones/utils/alerts";

export default function Galpones() {
  const [q, setQ] = React.useState("");
  const [view, setView] = React.useState("cards"); // futuro: "analytics"

  const list = React.useMemo(() => {
    const qn = q.trim().toLowerCase();
    return GALPONES
      .map(g => ({ ...g, alerts: g.alerts ?? buildAlerts(g) })) // autogenera si no trae
      .filter(g =>
        !qn ||
        g.nombre.toLowerCase().includes(qn) ||
        g.id.toLowerCase().includes(qn) ||
        (g.supervisor?.toLowerCase().includes(qn))
      );
      // opcional: ordenar por criticidad
      // .sort((a,b) => ({"CRITICO":0,"ALERTA":1,"NORMAL":2}[a.estado] ?? 9) -
      //                ({"CRITICO":0,"ALERTA":1,"NORMAL":2}[b.estado] ?? 9));
  }, [q]);

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Typography variant="h5" fontWeight={800} mb={1}>Gestión de Galpones</Typography>

      <Grid container spacing={2} alignItems="center" mb={2}>
        <Grid item xs={12} md={6}>
          <TextField
            fullWidth
            size="small"
            label="Buscar por nombre, código o supervisor…"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </Grid>
        <Grid item xs={12} md="auto">
          <ToggleButtonGroup
            size="small"
            exclusive
            value={view}
            onChange={(_, v) => v && setView(v)}
          >
            <ToggleButton value="cards">Cards</ToggleButton>
            <ToggleButton value="analytics">Analytics</ToggleButton>
          </ToggleButtonGroup>
        </Grid>
      </Grid>

      <Grid container spacing={2}>
        {list.map(g => (
          <Grid key={g.id} item xs={12} md={6} lg={4}>
            <GalponCard {...g} />
          </Grid>
        ))}
      </Grid>
    </Container>
  );
}
