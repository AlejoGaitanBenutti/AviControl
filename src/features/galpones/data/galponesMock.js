export const GALPONES = [
  {
    id: "GA-001",
    nombre: "Galpón Alpha",
    dias: 42,
    supervisor: "Juan Pérez",
    estado: "NORMAL", // NORMAL | ALERTA | CRITICO
    aves: { actuales: 15000, capacidad: 15500, actividadPct: 96.8 },
    pesoPromedioKg: 2.45,
    variacionPesoPct: 5.2,
    ica: 1.68,
    mortalidadPct: 2.1,
    eficienciaPct: 94.5,
    temperaturaC: 24.5,
    humedadPct: 62,
    sseHumidityUrl: "http://localhost:4000/stream/humedad", // opcional live
    sseTemperatureUrl: "http://localhost:4000/stream/temperatura"
  },
  {
    id: "GB-002",
    nombre: "Galpón Beta",
    dias: 37,
    supervisor: "María García",
    estado: "ALERTA",
    aves: { actuales: 14800, capacidad: 15500, actividadPct: 97.4 },
    pesoPromedioKg: 2.38,
    variacionPesoPct: 2.1,
    ica: 1.72,
    mortalidadPct: 2.8,
    eficienciaPct: 87.2,
    temperaturaC: 26.2,
    humedadPct: 58
  },
  {
    id: "GG-003",
    nombre: "Galpón Gamma",
    dias: 47,
    supervisor: "Carlos López",
    estado: "NORMAL",
    aves: { actuales: 15200, capacidad: 15400, actividadPct: 98.7 },
    pesoPromedioKg: 2.52,
    variacionPesoPct: 6.8,
    ica: 1.65,
    mortalidadPct: 1.9,
    eficienciaPct: 96.8,
    temperaturaC: 23.8,
    humedadPct: 64
  }
];
