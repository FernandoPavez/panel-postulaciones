import { useState, type ChangeEvent } from 'react';
import { leerRespaldo } from '../almacen.ts';
import type { Postulacion } from '../tipos.ts';

interface Props {
  postulaciones: Postulacion[];
  hoy: string;
  alRestaurar: (postulaciones: Postulacion[]) => void;
}

export function Respaldo({ postulaciones, hoy, alRestaurar }: Props) {
  const [mensaje, setMensaje] = useState('');

  function descargar() {
    const contenido = JSON.stringify(postulaciones, null, 2);
    const direccion = URL.createObjectURL(new Blob([contenido], { type: 'application/json' }));
    const enlace = document.createElement('a');
    enlace.href = direccion;
    enlace.download = `respaldo-postulaciones-${hoy}.json`;
    enlace.click();
    URL.revokeObjectURL(direccion);
  }

  async function restaurar(evento: ChangeEvent<HTMLInputElement>) {
    const campo = evento.currentTarget;
    const archivo = campo.files?.[0];
    if (archivo === undefined) {
      return;
    }

    try {
      const recuperadas = leerRespaldo(await archivo.text());
      const pregunta = `El respaldo tiene ${recuperadas.length} postulaciones y reemplazará las ${postulaciones.length} actuales. ¿Continuar?`;
      if (window.confirm(pregunta)) {
        alRestaurar(recuperadas);
        setMensaje('Respaldo restaurado.');
      }
    } catch {
      setMensaje('Ese archivo no es un respaldo de este panel. Elige uno descargado desde aquí.');
    }

    // Sin esto, elegir el mismo archivo otra vez no avisa del cambio.
    campo.value = '';
  }

  return (
    <section className="respaldo">
      <h2>Respaldo</h2>
      <p>
        Si borras los datos del navegador, se pierden las postulaciones. Descarga una copia de vez
        en cuando.
      </p>
      <div className="respaldo-botones">
        <button type="button" onClick={descargar} disabled={postulaciones.length === 0}>
          Descargar respaldo
        </button>
        <label className="boton-archivo">
          Restaurar respaldo
          <input type="file" accept="application/json,.json" onChange={restaurar} />
        </label>
      </div>
      <p role="status">{mensaje}</p>
    </section>
  );
}
