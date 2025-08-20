// broilerMocks.js
// Broiler mock generators (aprox. valores típicos de manuales Ross/Cobb)

// -------------------- Días --------------------
const DAY_LABELS = ["L", "M", "X", "J", "V", "S", "D"];
export const DAYS_7 = DAY_LABELS;

export const DAY_LABEL = {
  L: "Lunes",
  M: "Martes",
  X: "Miércoles",
  J: "Jueves",
  V: "Viernes",
  S: "Sábado",
  D: "Domingo",
};

// -------------------- Curvas simples --------------------

// g/ave/día según edad
function feedPerBird_g_day(age) {
  if (age <= 7)  return lerp(age,  1,  7,  18,  35);
  if (age <= 14) return lerp(age,  8, 14,  40,  70);
  if (age <= 21) return lerp(age, 15, 21,  75, 110);
  if (age <= 28) return lerp(age, 22, 28, 120, 150);
  if (age <= 35) return lerp(age, 29, 35, 160, 190);
  if (age <= 42) return lerp(age, 36, 42, 195, 215);
  return 215;
}

// peso objetivo (g/ave) por edad (anclajes típicos)
const PLAN_ANCHORS = [
  [0, 40],
  [7, 180],
  [14, 450],
  [21, 900],
  [28, 1500],
  [35, 2200],
  [42, 3000],
];

function planWeight_g(age) {
  if (age <= 0) return 40;
  for (let i = 1; i < PLAN_ANCHORS.length; i++) {
    const [x0, y0] = PLAN_ANCHORS[i - 1];
    const [x1, y1] = PLAN_ANCHORS[i];
    if (age <= x1) return lerp(age, x0, x1, y0, y1);
  }
  return PLAN_ANCHORS[PLAN_ANCHORS.length - 1][1];
}

// agua por kg de alimento (L/kg) según temperatura (base 1.7 a 21 °C)
function waterPerKg_feed(tempC = 21) {
  return 1.7 + Math.max(0, tempC - 21) * 0.03; // +0.03 por °C sobre 21
}

// FCR/ICA tendencia hacia un objetivo con algo de ruido
function fcrTrend(lastFcr = 1.67, days = 7) {
  const arr = [];
  let fcr = lastFcr + 0.02; // empieza un poco arriba y baja suave
  for (let i = days - 1; i >= 0; i--) {
    fcr = fcr - 0.01 + rand(-0.005, 0.005); // baja leve + ruido
    arr.unshift({ day: DAY_LABELS[i % 7], fcr: Number(fcr.toFixed(3)) });
  }
  return arr;
}

// -------------------- Generadores públicos --------------------

/** Consumo de alimento total del galpón (kg/día) para los últimos N días */
export function getDailyFeedKg({ ageDays, birdsAlive, days = 7 }) {
  const out = [];
  for (let i = days - 1; i >= 0; i--) {
    const age = ageDays - i;
    const gPerBird = feedPerBird_g_day(Math.max(1, age));
    const kgTotal = (gPerBird / 1000) * birdsAlive;
    out.push({
      day: DAY_LABELS[(days - 1 - i) % 7],
      kg: Math.round(kgTotal),
    });
  }
  return out;
}

/** Consumo de agua total (L/día) derivado del alimento + temperatura */
export function getDailyWaterL({ ageDays, birdsAlive, tempC = 21, days = 7 }) {
  const feed = getDailyFeedKg({ ageDays, birdsAlive, days });
  const ratio = waterPerKg_feed(tempC);
  return feed.map((d) => ({
    day: d.day,
    L: Math.round(d.kg * ratio),
  }));
}

/** FCR/ICA tendencia (unitless) para 7–14 días */
export function getICATrend({ lastFcr = 1.67, days = 7 }) {
  return fcrTrend(lastFcr, days);
}

/** Peso vs plan (% sobre el plan) para los últimos N días */
export function getWeightVsPlan({ ageDays, days = 7, deviationPct = 1.5 }) {
  const out = [];
  for (let i = days - 1; i >= 0; i--) {
    const age = ageDays - i;
    const plan = planWeight_g(age);
    const real = plan * (1 + rand(-deviationPct, deviationPct) / 100); // ±desvío
    const diffPct = ((real - plan) / plan) * 100;
    out.push({
      day: DAY_LABELS[(days - 1 - i) % 7],
      pct: Number(diffPct.toFixed(2)),
      real: Math.round(real),
      plan: Math.round(plan),
    });
  }
  return out;
}

/** Ambiente 24 h: temperatura (°C) y humedad (%) */
export function getEnvironment24h({
  tMean = 27,  // media diaria
  tAmp  = 3.5, // amplitud térmica
  hMean = 62,  // humedad media
  hAmp  = 12,  // amplitud de humedad
} = {}) {
  const out = [];
  for (let h = 0; h < 24; h++) {
    // pico de temp aprox 15:00 -> fase 15
    const rad = ((h - 15) / 24) * Math.PI * 2;
    const temp = tMean + tAmp * Math.sin(rad) + rand(-0.4, 0.4);
    const hum  = hMean - hAmp * Math.sin(rad) + rand(-2, 2);
    out.push({
      ts: `${String(h).padStart(2, "0")}:00`,
      temp: +temp.toFixed(1),
      hum:  Math.max(30, Math.min(95, Math.round(hum))),
    });
  }
  return out;
}

/** Mortalidad diaria (aves) para gráficos últimos N días */
export function getMortalityDaily({
  days = 14,
  birdsAlive = 20000,
  baseRate = 0.0008,   // ~0.08% diario de base
  variability = 0.4,   // ruido relativo ±40%
  spike = null,        // p.ej. { day: 12, mult: 2.5 }
} = {}) {
  const out = [];
  let alive = birdsAlive;

  for (let i = 1; i <= days; i++) {
    let mu = alive * baseRate * (1 + rand(-variability, variability));
    if (spike && i === spike.day) mu *= spike.mult;
    const mort = Math.max(0, Math.round(mu));
    out.push({ day: String(i).padStart(2, "0"), mort });
    alive -= mort;
  }
  return out;
}

/** KPIs rápidos para el dashboard */
export function getKpis({
  ageDays,
  initialBirds = 20000,
  mortalitySeries = [],
  lastFcr = 1.67,
  alerts = 3,
} = {}) {
  const pesoPromedio = Math.round(planWeight_g(ageDays)); // g/ave
  const ica = +lastFcr.toFixed(2);

  const bajas = mortalitySeries.reduce((s, d) => s + (d.mort || 0), 0);
  const mortAcumPct = initialBirds
    ? +((bajas / initialBirds) * 100).toFixed(1)
    : 0;

  return {
    pesoPromedio,    // g
    ica,             // unitless
    mortalidad: mortAcumPct, // %
    alertas: alerts, // n°
  };
}

// -------------------- Helpers --------------------
function lerp(x, x0, x1, y0, y1) {
  const t = (x - x0) / (x1 - x0);
  return y0 + t * (y1 - y0);
}

// Random con semilla opcional (si querés reproducibilidad)
let _seed = null;
export function setMockSeed(s) { _seed = typeof s === "number" ? s : 1; }
function rnd() {
  if (_seed == null) return Math.random();
  _seed = (_seed * 9301 + 49297) % 233280;
  return _seed / 233280;
}
function rand(min, max) {
  return min + (max - min) * rnd();
}
