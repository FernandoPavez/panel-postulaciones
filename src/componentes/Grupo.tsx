import type { PostulacionConSeguimiento } from '../seguimiento.ts';
import type { Postulacion } from '../tipos.ts';
import { Fila } from './Fila.tsx';
import { EscalaDeFechas } from './LineaDeTiempo.tsx';

interface Props {
  titulo: string;
  elementos: PostulacionConSeguimiento[];
  hoy: string;
  // Un grupo plegable parte cerrado. Sirve para lo que ya no pide atención.
  plegable?: boolean;
  alEditar: (postulacion: Postulacion) => void;
  alInsistir: (postulacion: Postulacion) => void;
  alCerrar: (postulacion: Postulacion) => void;
}

export function Grupo({ titulo, elementos, hoy, plegable = false, ...acciones }: Props) {
  if (elementos.length === 0) {
    return null;
  }

  const encabezado = (
    <h2>
      {titulo} <span className="cantidad">{elementos.length}</span>
    </h2>
  );
  const filas = (
    <ul>
      {elementos.map(({ postulacion, seguimiento }) => (
        <Fila
          key={postulacion.id}
          postulacion={postulacion}
          seguimiento={seguimiento}
          hoy={hoy}
          {...acciones}
        />
      ))}
    </ul>
  );

  if (plegable) {
    return (
      <details className="grupo">
        <summary>{encabezado}</summary>
        <div className="grupo-cabecera">
          <EscalaDeFechas hoy={hoy} />
        </div>
        {filas}
      </details>
    );
  }

  return (
    <section className="grupo">
      <div className="grupo-cabecera">
        {encabezado}
        <EscalaDeFechas hoy={hoy} />
      </div>
      {filas}
    </section>
  );
}
