import { useEffect, useState } from "react";


export default function useTemperatureSSE(url) {  // Esta url la probee /stream/:canal
                                                // El canal es temperatura.
    const [temp, setTemp]= useState(null);

    useEffect(()=>{

        if(!url) return; // Si no hay url no hacemos nada
        const es = new EventSource(url); //  abre la conexion SSE
        const onMsg = (e)=>{
            try{
                setTemp(Number(JSON.parse(e.data).value));
            }
            catch{}
        };

        es.addEventListener("temperatura", onMsg); // Escucha eventos solo llamados "temperatura"
        es.onerror = () =>{} // Silencioso // si hay eerror lo ignora y reintenta
        return ()=> es.close();
    },
[url]);

return temp;




}