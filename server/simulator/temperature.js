// server/simulators/temperature.js
import mqtt from "mqtt";

// Parámetros (podés sobreescribir con variables de entorno)
const farm     = process.env.FARM       ?? "alpha";
const barn     = process.env.BARN       ?? "1";
const sensorId = process.env.SENSOR_ID  ?? "tmp-1";

const meanC     = Number(process.env.MEAN_C     ?? 24);   // promedio
const ampC      = Number(process.env.AMP_C      ?? 4);    // amplitud (±)
const noiseC    = Number(process.env.NOISE_C    ?? 0.3);  // ruido aleatorio
const periodSec = Number(process.env.PERIOD_SEC ?? 300);  // ciclo completo (5 min demo)
const tickMs    = Number(process.env.TICK_MS    ?? 2000); // cada cuánto publicar

const statusTopic = `granjas/${farm}/galpon/${barn}/status`;
const dataTopic   = `granjas/${farm}/galpon/${barn}/sensor/temperatura`;

const client = mqtt.connect(process.env.MQTT_URL ?? "mqtt://127.0.0.1:1883", {
  clientId: `sim-${sensorId}`,
  keepalive: 30,
  clean: true,
  will: { topic: statusTopic, payload: "offline", qos: 1, retain: true },
});

client.on("connect", () => {
  console.log("🧪 Simulador de temperatura conectado");
  client.publish(statusTopic, "online", { qos: 1, retain: true });

  setInterval(() => {
    const t = Date.now() / 1000;
    const phase = (t % periodSec) / periodSec;           // 0..1
    const wave  = Math.sin(2 * Math.PI * phase);         // -1..1
    let value   = meanC + ampC * wave + (Math.random() - 0.5) * 2 * noiseC;
    value       = Math.max(-10, Math.min(50, value));    // clamp por las dudas

    const payload = {
      ts: Date.now(),
      value: Number(value.toFixed(1)),
      unit: "°C",
      sensorId,
      quality: "ok",
    };

    client.publish(dataTopic, JSON.stringify(payload), { qos: 1 });
  }, tickMs);
});

client.on("error", e => console.error("MQTT error:", e.message));
client.on("reconnect", () => console.log("…reconectando MQTT"));
client.on("offline", () => console.log("MQTT offline"));

process.on("SIGINT", () => {
  console.log("\nApagando simulador de temperatura…");
  client.publish(statusTopic, "offline", { qos: 1, retain: true }, () => {
    client.end(true, () => process.exit(0));
  });
});
