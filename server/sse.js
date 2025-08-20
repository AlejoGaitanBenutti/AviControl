// server/sse.js
import express from "express";
import cors from "cors";
import { streams } from "./bus.js";
import "./mqtt-bridge.js"; // <- activa el bridge

const app = express();

// CORS abierto para pruebas locales
app.use(cors({ origin: true }));

// HUMEDAD: /stream/humedad  (si querés, luego agregamos ?farm=alpha&barn=1 para filtrar)
app.get("/stream/:canal", (req, res) => {
  
  const canal = req.params.canal;
  const set = streams[canal];

  if(!set){
    res.status(400).json({error: `Canal inválido: ${canal}`});
    return;
  }
  
  // Cabeceras SSE
  res.writeHead(200, {
    "Content-Type": "text/event-stream",
    "Cache-Control": "no-cache",
    "Connection": "keep-alive",
    "Access-Control-Allow-Origin": "*",
  });

  

  // ping para mantener viva la conexión en proxies/NAT
  const ping = setInterval(() => res.write(": ping\n\n"), 15000);

  // registrar conexión
  set.add(res);
  console.log(`+ Cliente SSE ${canal} conectado (${set.size})`);

  // limpieza al cerrar
  req.on("close", () => {
    clearInterval(ping);
    set.delete(res);
    res.end();
    console.log(`- Cliente SSE ${canal} desconectado (${set.size})`);
  });
});




const PORT = process.env.PORT || 4000;
app.listen(PORT, () => console.log(`SSE listo en http://localhost:${PORT}`));
