import { useEffect, useState } from 'react';
import { CLAVE_DE_GUARDADO, guardarPostulaciones, leerPostulaciones } from './almacen.ts';
import { crearEjemplos } from './ejemplos.ts';
import { fechaDeHoy } from './fechas.ts';
import type { Postulacion } from './tipos.ts';
import type { Origen } from './usarOrigen.ts';

const TEXTO_SIN_GUARDAR =
  'El navegador no dejó guardar el cambio y se perderá al cerrar la página. Descarga un respaldo.';

interface AvisoDeCambio {
  // Distingue dos avisos seguidos con el mismo texto.
  id: string;
  origen: Origen;
  texto: string;
  // La lista antes del cambio, para poder deshacerlo.
  anteriores: Postulacion[] | null;
}

// Los ejemplos se pueden modificar, pero solo en memoria: al recargar vuelven a su estado inicial.
export function usarPostulaciones(origen: Origen) {
  const [ejemplos, setEjemplos] = useState(() => crearEjemplos(fechaDeHoy()));
  const [mias, setMias] = useState(leerPostulaciones);
  const [aviso, setAviso] = useState<AvisoDeCambio | null>(null);

  // Si el panel está abierto en dos pestañas, evita que una borre lo que se guardó en la otra.
  useEffect(() => {
    function actualizarDesdeOtraPestana(evento: StorageEvent) {
      if (evento.key === CLAVE_DE_GUARDADO) {
        setMias(leerPostulaciones());
        // Deshacer aquí borraría lo que se hizo en la otra pestaña.
        setAviso(null);
      }
    }
    window.addEventListener('storage', actualizarDesdeOtraPestana);
    return () => window.removeEventListener('storage', actualizarDesdeOtraPestana);
  }, []);

  const postulaciones = origen === 'ejemplo' ? ejemplos : mias;

  function reemplazarTodas(
    nuevas: Postulacion[],
    texto: string,
    anteriores: Postulacion[] | null = postulaciones,
  ) {
    let textoDelAviso = texto;
    if (origen === 'ejemplo') {
      setEjemplos(nuevas);
    } else {
      setMias(nuevas);
      const seGuardo = guardarPostulaciones(nuevas);
      if (!seGuardo) {
        textoDelAviso = TEXTO_SIN_GUARDAR;
      }
    }
    setAviso({ id: crypto.randomUUID(), origen, texto: textoDelAviso, anteriores });
  }

  function agregar(nueva: Postulacion, texto: string) {
    reemplazarTodas([...postulaciones, nueva], texto);
  }

  function actualizar(cambiada: Postulacion, texto: string) {
    const nuevas = postulaciones.map((actual) => (actual.id === cambiada.id ? cambiada : actual));
    reemplazarTodas(nuevas, texto);
  }

  function eliminar(id: string, texto: string) {
    const nuevas = postulaciones.filter((actual) => actual.id !== id);
    reemplazarTodas(nuevas, texto);
  }

  function deshacer(anteriores: Postulacion[]) {
    reemplazarTodas(anteriores, 'Cambio deshecho.', null);
  }

  return {
    postulaciones,
    // Un cambio en los ejemplos no se anuncia ni se deshace desde «Mis postulaciones».
    aviso: aviso?.origen === origen ? aviso : null,
    cerrarAviso: () => setAviso(null),
    agregar,
    actualizar,
    eliminar,
    reemplazarTodas,
    deshacer,
  };
}
