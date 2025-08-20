import { useEffect, useState } from "react";

export default function useHumiditySSE(url) {
  const [hum, setHum] = useState(null);
  useEffect(() => {
    if (!url) return;
    const es = new EventSource(url);
    const onMsg = (e) => {
      try { setHum(Number(JSON.parse(e.data).value)); } catch {}
    };
    es.addEventListener("humedad", onMsg);
    es.onerror = () => {}; // silencioso
    return () => es.close();
  }, [url]);
  return hum; // null si no llegó nada
}
