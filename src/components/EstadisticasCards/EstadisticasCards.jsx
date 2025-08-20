import React from "react";
import { Grid, Card, CardContent, Typography } from "@mui/material";

const data = [
  { label: "Peso Promedio", value: "1,87 kg" },
  { label: "Mortalidad Hoy", value: "14 aves" },
  { label: "Temp", value: "28 °C" },
  { label: "Humedad", value: "65%" },
  { label: "Aves Vivas", value: "9865" },
];

const EstadisticasCards = () => {
  return (
    <>
      {data.map((item, index) => (
        <Grid item xs={12} sm={6} md={4} lg={2.4} key={index}>
          <Card sx={{ bgcolor: "#3a4a4a", color: "#fff" }}>
            <CardContent>
              <Typography variant="subtitle2" gutterBottom>
                {item.label}
              </Typography>
              <Typography variant="h6">{item.value}</Typography>
            </CardContent>
          </Card>
        </Grid>
      ))}
    </>
  );
};

export default EstadisticasCards;