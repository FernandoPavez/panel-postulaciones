import { useEffect, useState } from 'react';
import { CLAVE_DE_GUARDADO, guardarPostulaciones, leerPostulaciones } from './almacen.ts';
import { crearEjemplos } from './ejemplos.ts';
import { fechaDeHoy } from './fechas.ts';
import type { Postulacion } from './tipos.ts';
import type { Origen } from './usarOrigen.ts';

// Los ejemplos se pueden modificar, pero solo en memoria: al recargar vuelven a su estado inicial.
export function usarPostulaciones(origen: Origen) {
  const [ejemplos, setEjemplos] = useState(() => crearEjemplos(fechaDeHoy()));
  const [mias, setMias] = useState(leerPostulaciones);

  // Si el panel está abierto en dos pestañas, evita que una borre lo que se guardó en la otra.
  useEffect(() => {
    function actualizarDesdeOtraPestana(evento: StorageEvent) {
      if (evento.key === CLAVE_DE_GUARDADO) {
        setMias(leerPostulaciones());
      }
    }
    window.addEventListener('storage', actualizarDesdeOtraPestana);
    return () => window.removeEventListener('storage', actualizarDesdeOtraPestana);
  }, []);

  function reemplazarTodas(nuevas: Postulacion[]) {
    if (origen === 'ejemplo') {
      setEjemplos(nuevas);
      return;
    }
    guardarPostulaciones(nuevas);
    setMias(nuevas);
  }

  const postulaciones = origen === 'ejemplo' ? ejemplos : mias;

  function agregar(nueva: Postulacion) {
    reemplazarTodas([...postulaciones, nueva]);
  }

  function actualizar(cambiada: Postulacion) {
    reemplazarTodas(
      postulaciones.map((actual) => (actual.id === cambiada.id ? cambiada : actual)),
    );
  }

  function eliminar(id: string) {
    reemplazarTodas(postulaciones.filter((actual) => actual.id !== id));
  }

  return { postulaciones, agregar, actualizar, eliminar, reemplazarTodas };
}
