import { useLayoutEffect, useRef, useState } from 'react';
import {
  ETAPAS,
  NOMBRES_DE_ETAPA,
  type DatosDelFormulario,
  type Etapa,
  type Postulacion,
} from '../tipos.ts';

interface Props {
  // Es null cuando se agrega una postulación nueva.
  postulacion: Postulacion | null;
  hoy: string;
  alGuardar: (datos: DatosDelFormulario) => void;
  alEliminar: (postulacion: Postulacion) => void;
  alCancelar: () => void;
}

export function Formulario({ postulacion, hoy, alGuardar, alEliminar, alCancelar }: Props) {
  const ventana = useRef<HTMLDialogElement>(null);
  const [fechaPostulacion, setFechaPostulacion] = useState(postulacion?.fechaPostulacion ?? hoy);
  // Es null mientras no se elija: al agregar, el último contacto es el mismo día en que postulé.
  const [contactoElegido, setContactoElegido] = useState(postulacion?.ultimoContacto ?? null);

  // showModal() bloquea el fondo, mantiene el foco dentro y permite cerrar con Escape.
  // Al ser un efecto de layout, close() alcanza a devolver el foco al botón que abrió la ventana.
  useLayoutEffect(() => {
    const dialogo = ventana.current;
    dialogo?.showModal();
    return () => dialogo?.close();
  }, []);

  function leerYGuardar(formulario: FormData) {
    const leer = (campo: string) => String(formulario.get(campo)).trim();
    alGuardar({
      cargo: leer('cargo'),
      empresa: leer('empresa'),
      etapa: leer('etapa') as Etapa,
      fechaPostulacion: leer('fechaPostulacion'),
      ultimoContacto: leer('ultimoContacto'),
      enlace: leer('enlace'),
      notas: leer('notas'),
    });
  }

  return (
    <dialog ref={ventana} onCancel={alCancelar} aria-labelledby="titulo-formulario">
      <form action={leerYGuardar}>
        <h2 id="titulo-formulario">
          {postulacion === null ? 'Agregar postulación' : 'Editar postulación'}
        </h2>

        <label>
          Cargo
          <input name="cargo" defaultValue={postulacion?.cargo} pattern=".*\S.*" required />
        </label>
        <label>
          Empresa
          <input name="empresa" defaultValue={postulacion?.empresa} pattern=".*\S.*" required />
        </label>
        <label>
          Etapa
          <select name="etapa" defaultValue={postulacion?.etapa ?? 'enviada'}>
            {ETAPAS.map((etapa) => (
              <option key={etapa} value={etapa}>
                {NOMBRES_DE_ETAPA[etapa]}
              </option>
            ))}
          </select>
        </label>
        <div className="campos-de-fecha">
          <label>
            Fecha de postulación
            <input
              type="date"
              name="fechaPostulacion"
              value={fechaPostulacion}
              onChange={(evento) => setFechaPostulacion(evento.target.value)}
              max={hoy}
              required
            />
          </label>
          <label>
            Último contacto
            <input
              type="date"
              name="ultimoContacto"
              value={contactoElegido ?? fechaPostulacion}
              onChange={(evento) => setContactoElegido(evento.target.value)}
              min={fechaPostulacion}
              aria-describedby="ayuda-contacto"
              required
            />
          </label>
        </div>
        <p id="ayuda-contacto" className="ayuda">
          Desde el último contacto se cuentan los días para insistir. Si tienes una entrevista
          agendada, pon la fecha de la entrevista.
        </p>
        <label>
          Enlace del aviso (opcional)
          <input type="url" name="enlace" defaultValue={postulacion?.enlace} />
        </label>
        <label>
          Notas (opcional)
          <textarea name="notas" rows={3} defaultValue={postulacion?.notas} />
        </label>

        <div className="formulario-botones">
          <button type="submit" className="boton-principal">
            Guardar
          </button>
          <button type="button" onClick={alCancelar}>
            Cancelar
          </button>
          {postulacion !== null && (
            <button
              type="button"
              className="boton-eliminar"
              onClick={() => alEliminar(postulacion)}
            >
              Eliminar
            </button>
          )}
        </div>
      </form>
    </dialog>
  );
}
