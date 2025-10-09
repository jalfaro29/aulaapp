import { useState } from 'react';

export default function UseFechaActual(){
   const obtenerFecha = () => {
        const fecha = new Date();
        return fecha.toLocaleDateString('es-CR', { timeZone: 'America/Costa_Rica'});
    };

    const [fecha, setFecha] = useState(obtenerFecha());

   
    const resetearFecha = () => {
        setFecha(obtenerFecha());
    };

    return [fecha, setFecha, resetearFecha];
};