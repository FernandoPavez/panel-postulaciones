import { useState } from 'react';
import { crearPostulacion, editarPostulacion, registrarInsistencia } from './cambios.ts';
import { Aviso } from './componentes/Aviso.tsx';
import { Encabezado } from './componentes/Encabezado.tsx';
import { Formulario } from './componentes/Formulario.tsx';
import { Grupo } from './componentes/Grupo.tsx';
import { Leyenda } from './componentes/Leyenda.tsx';
import { Respaldo } from './componentes/Respaldo.tsx';
import { fechaDeHoy } from './fechas.ts';
import { agrupar } from './seguimiento.ts';
import type { DatosDelFormulario, Postulacion } from './tipos.ts';
import { usarOrigen } from './usarOrigen.ts';
import { usarPostulaciones } from './usarPostulaciones.ts';

export function App() {
  const origen = usarOrigen();
  const { postulaciones, aviso, ...cambios } = usarPostulaciones(origen);
  const [formularioAbierto, setFormularioAbierto] = useState(false);
  const [enEdicion, setEnEdicion] = useState<Postulacion | null>(null);

  const hoy = fechaDeHoy();
  const { porHacer, enEspera, cerradas } = agrupar(postulaciones, hoy);

  function abrirFormulario(postulacion: Postulacion | null) {
    setEnEdicion(postulacion);
    setFormularioAbierto(true);
  }

  function guardar(datos: DatosDelFormulario) {
    if (enEdicion === null) {
      cambios.agregar(crearPostulacion(datos), `Postulación a ${datos.empresa} agregada.`);
    } else {
      cambios.actualizar(
        editarPostulacion(enEdicion, datos),
        `Cambios guardados en ${datos.empresa}.`,
      );
    }
    setFormularioAbierto(false);
  }

  function eliminar(postulacion: Postulacion) {
    cambios.eliminar(postulacion.id, `Postulación a ${postulacion.empresa} eliminada.`);
    setFormularioAbierto(false);
  }

  function insistir(postulacion: Postulacion) {
    cambios.actualizar(
      registrarInsistencia(postulacion, hoy),
      `Anotado: hoy insististe con ${postulacion.empresa}.`,
    );
  }

  function darPorCerrada(postulacion: Postulacion) {
    cambios.actualizar(
      { ...postulacion, etapa: 'sinRespuesta' },
      `${postulacion.empresa} pasó a Cerradas.`,
    );
  }

  const accionesDeFila = {
    alEditar: abrirFormulario,
    alInsistir: insistir,
    alCerrar: darPorCerrada,
  };

  return (
    <>
      <Encabezado
        origen={origen}
        porHacer={porHacer}
        total={postulaciones.length}
        alAgregar={() => abrirFormulario(null)}
      />
      <main>
        {postulaciones.length > 0 && <Leyenda />}
        {postulaciones.length === 0 && (
          <p className="sin-postulaciones">
            Anota el cargo, la empresa y la fecha en que postulaste. El panel cuenta los días desde
            el último contacto y te dice cuándo insistir. En <a href="#ejemplo">Ejemplo</a> puedes
            ver cómo queda.
          </p>
        )}
        <Grupo titulo="Te toca a ti" elementos={porHacer} hoy={hoy} {...accionesDeFila} />
        <Grupo titulo="Esperando respuesta" elementos={enEspera} hoy={hoy} {...accionesDeFila} />
        <Grupo titulo="Cerradas" elementos={cerradas} hoy={hoy} plegable {...accionesDeFila} />
        {origen === 'mias' && (
          <Respaldo
            postulaciones={postulaciones}
            hoy={hoy}
            alRestaurar={(recuperadas) =>
              cambios.reemplazarTodas(recuperadas, 'Respaldo restaurado.')
            }
          />
        )}
      </main>
      {aviso !== null && (
        <Aviso
          key={aviso.id}
          texto={aviso.texto}
          alDeshacer={aviso.anteriores && (() => cambios.deshacer(aviso.anteriores!))}
          alCerrar={cambios.cerrarAviso}
        />
      )}
      {formularioAbierto && (
        <Formulario
          postulacion={enEdicion}
          hoy={hoy}
          alGuardar={guardar}
          alEliminar={eliminar}
          alCancelar={() => setFormularioAbierto(false)}
        />
      )}
    </>
  );
}
