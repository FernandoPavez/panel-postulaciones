import { useEffect, useState } from 'react';

export type Origen = 'ejemplo' | 'mias';

function leerOrigen(): Origen {
  if (window.location.hash === '#mias') {
    return 'mias';
  }
  return 'ejemplo';
}

// El origen va en la dirección para poder guardar #mias en favoritos.
// Sin nada en la dirección se ven los ejemplos, así no muestro mis datos por accidente.
export function usarOrigen(): Origen {
  const [origen, setOrigen] = useState(leerOrigen);

  useEffect(() => {
    function actualizar() {
      setOrigen(leerOrigen());
    }
    window.addEventListener('hashchange', actualizar);
    return () => window.removeEventListener('hashchange', actualizar);
  }, []);

  return origen;
}
