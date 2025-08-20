import React from "react";
import { Grid } from "@mui/material";
import Overview from "../features/dashboard/Overview";

const Dashboard = () => {
  return (
    <Grid container spacing={2} sx={{justifyContent:"center"}}>
      <Overview />
      {/* Aquí irán otros componentes como gráfico y tabla */}
    </Grid>
  );
};

export default Dashboard;
