import { contarDias, fechaCorta } from '../fechas.ts';
import type { Seguimiento } from '../seguimiento.ts';
import { NOMBRES_DE_ETAPA, type Postulacion } from '../tipos.ts';
import { LineaDeTiempo } from './LineaDeTiempo.tsx';

interface Props {
  postulacion: Postulacion;
  seguimiento: Seguimiento;
  hoy: string;
  alEditar: (postulacion: Postulacion) => void;
  alInsistir: (postulacion: Postulacion) => void;
  alCerrar: (postulacion: Postulacion) => void;
}

export function Fila({ postulacion, seguimiento, hoy, alEditar, alInsistir, alCerrar }: Props) {
  const { cargo, empresa, etapa, enlace, notas, insistencias } = postulacion;
  const requiereAccion = seguimiento.accion !== 'esperar' && seguimiento.accion !== 'ninguna';

  return (
    <li className="fila">
      <div className="fila-datos">
        <h3>{cargo}</h3>
        <p>
          {empresa}
          {enlace !== '' && (
            <>
              {', '}
              <a href={enlace} target="_blank" rel="noreferrer">
                ver aviso
              </a>
            </>
          )}
        </p>
        {notas !== '' && <p className="notas">{notas}</p>}
      </div>

      <LineaDeTiempo postulacion={postulacion} seguimiento={seguimiento} hoy={hoy} />

      <div className="fila-estado">
        <p className="etapa">{NOMBRES_DE_ETAPA[etapa]}</p>
        <p className={requiereAccion ? 'pendiente' : undefined}>
          {describirSeguimiento(postulacion, seguimiento, hoy)}
        </p>
        {insistencias > 0 && <p>{describirInsistencias(insistencias)}</p>}
      </div>

      <div className="fila-botones">
        {seguimiento.accion === 'insistir' && (
          <button
            type="button"
            className="boton-principal"
            aria-label={`Ya insistí con ${empresa}`}
            onClick={() => alInsistir(postulacion)}
          >
            Ya insistí
          </button>
        )}
        {seguimiento.accion === 'darPorCerrada' && (
          <button
            type="button"
            className="boton-principal"
            aria-label={`Dar por cerrada la postulación a ${empresa}`}
            onClick={() => alCerrar(postulacion)}
          >
            Dar por cerrada
          </button>
        )}
        <button
          type="button"
          className="boton-discreto"
          aria-label={`Editar ${cargo} en ${empresa}`}
          onClick={() => alEditar(postulacion)}
        >
          Editar
        </button>
      </div>
    </li>
  );
}

function describirSeguimiento(
  postulacion: Postulacion,
  seguimiento: Seguimiento,
  hoy: string,
): string {
  const { accion, fechaLimite, diasDeAtraso } = seguimiento;

  if (accion === 'responderOferta') {
    return 'Esperan tu respuesta';
  }
  if (accion === 'darPorCerrada') {
    return 'Ya insististe y no contestaron';
  }
  if (accion === 'insistir' && diasDeAtraso === 0) {
    return 'Insistir hoy';
  }
  if (accion === 'insistir') {
    return `Insistir, atraso de ${contarDias(diasDeAtraso)}`;
  }
  if (postulacion.ultimoContacto > hoy) {
    return `Cita el ${fechaCorta(postulacion.ultimoContacto)}`;
  }
  if (fechaLimite !== null) {
    return `Insistir el ${fechaCorta(fechaLimite)}`;
  }
  return `Último contacto el ${fechaCorta(postulacion.ultimoContacto)}`;
}

function describirInsistencias(insistencias: number): string {
  if (insistencias === 1) {
    return 'Insististe 1 vez';
  }
  return `Insististe ${insistencias} veces`;
}
