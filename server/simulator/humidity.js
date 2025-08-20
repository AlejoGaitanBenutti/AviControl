// server/simulators/humidity.js
import mqtt from "mqtt";

// ---- Config del simulador (podés pasar todo por envs)
const farm = process.env.FARM ?? "alpha";
const barn = process.env.BARN ?? "1";
const sensorId = process.env.SENSOR_ID ?? "hum-1";

const statusTopic = `granjas/${farm}/galpon/${barn}/status`;
const dataTopic   = `granjas/${farm}/galpon/${barn}/sensor/humedad`;

// Conexión al broker
const client = mqtt.connect("mqtt://127.0.0.1:1883", {
  clientId: `sim-${sensorId}`,   // id único para esta conexión
  keepalive: 30,                 // ping cada 30s
  clean: true,                   // sesión limpia
  will: {                        // LWT: si se cae, marcar offline
    topic: statusTopic,
    payload: "offline",
    qos: 1,
    retain: true
  }
});

client.on("connect", () => {
  console.log("✅ Simulador de humedad conectado");

  // Mensaje de “nacimiento” (birth)
  client.publish(statusTopic, "online", { qos: 1, retain: true });

  let h = 62; // % inicial

  setInterval(() => {
    // Ruido suave + límites realistas
    h += (Math.random() - 0.5) * 1.2;
    h = Math.max(45, Math.min(85, h));

    const payload = {
      ts: Date.now(),
      value: Number(h.toFixed(1)),
      unit: "%",
      sensorId,
      quality: "ok"
    };

    client.publish(dataTopic, JSON.stringify(payload), { qos: 1, retain: false });
  }, 2000);
});

client.on("error", (err) => {
  console.error("❌ MQTT error:", err.message);
});

client.on("reconnect", () => console.log("…reconectando MQTT"));
client.on("close", () => console.log("MQTT cerrado"));
client.on("offline", () => console.log("MQTT offline"));

// Cierre limpio del simulador
process.on("SIGINT", () => {
  console.log("\nApagando simulador…");
  // En cierre limpio, publicamos offline nosotros
  client.publish(statusTopic, "offline", { qos: 1, retain: true }, () => {
    client.end(true, () => process.exit(0));
  });
});
