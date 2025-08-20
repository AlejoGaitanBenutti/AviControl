// server/mqtt-bridge.js
import mqtt from "mqtt";
import { broadcast } from "./bus.js";

//El bridge comunica el broker con el sse, transformando mensajes MQTT a Eventos SSE.

const BROKER_URL = process.env.MQTT_URL ?? "mqtt://127.0.0.1:1883";  //define donde va a conectar y lo guarda en variable, toma la url del BROKER 

const client = mqtt.connect(BROKER_URL, {   // Conexion al mqtt
  clientId: "bridge-avicontrol", // Identificador unico del cliente
  clean: true,                   // sesion limpia, no mantiene cola de QoS entre reinicios.
  keepalive: 30,                 // Latido/ping, cada 30s
  reconnectPeriod: 2000,         // Reintento cada 2s si se pierde conexion.
});

client.on("connect", () => {                                 // al conectar
  console.log("✅ Bridge MQTT conectado a", BROKER_URL);

  client.subscribe(  // se suscribe el cliente a 
    [
      "granjas/+/galpon/+/sensor/#", // Captura todos los sensores de cualquier granja/galpon.
      "granjas/+/galpon/+/status",   // online/offline  , Muestra los estados.
    ],
    { qos: 1 },    // Pedimos hasta QoS 1 en la suscripcion (el QoS final lo negocia el BROKER, segun como publique el emisor)
    (err, granted) => {
      if (err) return console.error("❌ Error al suscribir:", err.message);
      console.log("📡 Suscrito a:", granted.map(g => `${g.topic} (qos ${g.qos})`).join(", "));
    }
  );
});

client.on("message", (topic, buf) => {   // Recepcion del mensaje , arma el "topico ", aca llega el topico y buff seria el payload
  const p = topic.split("/");                 // aca esta el topico COMPLETO, que llego por parametros, si llego p = ["granjas","alpha","galpon","1","sensor","humedad"]
  const farm  = p[1];       // seria p[1] = alpha
  const barn  = p[3];       //  p[3] = 1
  const kind  = p[4];       //   p[4] = sensor
  const tipo  = p[5];      // p[5] =  humedad | agua | ica | undefined

  let payload; // 
  try { payload = JSON.parse(buf.toString()); }   //intenta parsear, 
  catch { payload = { value: buf.toString() }; }  //si no, lo devuelve como value "..."

  const base = { farm, barn, topic, ...payload };  // Objeto base que viaja a la UI., lo reenviamos por SSE al navegador incluye farm barn topic y los datos del sensor.

  if (kind === "status") {
    broadcast("status", "status", base);
    return;
  }

  if (tipo === "humedad")         broadcast("humedad ","humedad", base);
  else if(tipo === "temperatura") broadcast("temperatura","temperatura", base)
  else if (tipo === "agua")       broadcast("agua", "agua", base);
  else if (tipo === "ica")        broadcast("ica", "ica", base);
  else                            console.log("↪︎ Ignorado:", topic);
});

client.on("reconnect", () => console.log("…reconectando MQTT"));
client.on("close",      () => console.log("MQTT cerrado"));
client.on("offline",    () => console.log("MQTT offline"));
client.on("error",   e  => console.error("❌ MQTT error:", e.message));
