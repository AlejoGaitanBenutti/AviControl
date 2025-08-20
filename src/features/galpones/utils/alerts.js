// mismos umbrales que usa la card
export const TEMP = { okMin: 20, okMax: 30, warnMin: 18, warnMax: 32 }; // °C
export const HUM  = { okMin: 40, okMax: 70, warnMin: 35, warnMax: 75 }; // %

export function buildAlerts(g) {
  const a = [];

  // Temperatura
  const t = g.temperaturaC;
  if (t != null) {
    if (t < TEMP.warnMin) a.push("Temperatura muy baja");
    else if (t > TEMP.warnMax) a.push("Temperatura muy alta");
    else if (t < TEMP.okMin) a.push("Temperatura baja");
    else if (t > TEMP.okMax) a.push("Temperatura alta");
  }

  // Humedad
  const h = g.humedadPct;
  if (h != null) {
    if (h < HUM.warnMin) a.push("Humedad muy baja");
    else if (h > HUM.warnMax) a.push("Humedad muy alta");
    else if (h < HUM.okMin) a.push("Humedad baja");
    else if (h > HUM.okMax) a.push("Humedad alta");
  }

  // Ejemplos extra (ajustá a lo que uses)
  if (g.ica != null && g.ica > 1.70) a.push(`ICA elevado (${g.ica.toFixed(2)})`);
  if (g.mortalidadPct != null && g.mortalidadPct > 3) a.push("Mortalidad alta");

  return a;
}
