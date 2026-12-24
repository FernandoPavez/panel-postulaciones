import type { PostulacionConSeguimiento } from '../seguimiento.ts';
import type { Postulacion } from '../tipos.ts';
import { Fila } from './Fila.tsx';
import { EscalaDeFechas } from './LineaDeTiempo.tsx';

interface Props {
  titulo: string;
  elementos: PostulacionConSeguimiento[];
  hoy: string;
  alEditar: (postulacion: Postulacion) => void;
  alInsistir: (postulacion: Postulacion) => void;
  alCerrar: (postulacion: Postulacion) => void;
}

export function Grupo({ titulo, elementos, hoy, ...acciones }: Props) {
  if (elementos.length === 0) {
    return null;
  }

  return (
    <section className="grupo">
      <div className="grupo-cabecera">
        <h2>
          {titulo} <span className="cantidad">{elementos.length}</span>
        </h2>
        <EscalaDeFechas hoy={hoy} />
      </div>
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
    </section>
  );
}
