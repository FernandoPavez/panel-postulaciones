import { useEffect, useRef } from 'react';

interface Props {
  texto: string;
  // Es null cuando no hay nada que deshacer.
  alDeshacer: (() => void) | null;
  alCerrar: () => void;
}

export function Aviso({ texto, alDeshacer, alCerrar }: Props) {
  const caja = useRef<HTMLDivElement>(null);

  // El botón que se usó suele desaparecer con su fila. Traer el foco aquí deja «Deshacer» a un Tab.
  useEffect(() => {
    caja.current?.focus({ preventScroll: true });
  }, []);

  return (
    <div ref={caja} className="aviso" role="status" tabIndex={-1}>
      <p>{texto}</p>
      {alDeshacer !== null && (
        <button type="button" onClick={alDeshacer}>
          Deshacer
        </button>
      )}
      <button type="button" onClick={alCerrar}>
        Cerrar
      </button>
    </div>
  );
}
