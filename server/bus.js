// server/bus.js
export const streams = {
  humedad: new Set(),       // Sala Humedad --- Streams.humedad (set de conexxiones mirando humedad)
  temperatura: new Set(),   // Sala temperatura--- Streams.temperatura (set de conexxiones mirando temperatura)
  agua: new Set(),  
  ica: new Set(),    
  peso: new Set(),
  status: new Set(),
};

export function broadcast(channel, eventName, payload) {
  const frame = `event: ${eventName}\ndata: ${JSON.stringify(payload)}\n\n`;
  for (const res of streams[channel] ?? []) {
    try { res.write(frame); } catch { /* conexión muerta */ }
  }
}
