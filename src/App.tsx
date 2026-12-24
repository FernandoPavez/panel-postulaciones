import { useState } from 'react';
import { crearPostulacion, editarPostulacion, registrarInsistencia } from './cambios.ts';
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
  const { postulaciones, agregar, actualizar, eliminar, reemplazarTodas } =
    usarPostulaciones(origen);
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
      agregar(crearPostulacion(datos));
    } else {
      actualizar(editarPostulacion(enEdicion, datos));
    }
    setFormularioAbierto(false);
  }

  function confirmarEliminacion(postulacion: Postulacion) {
    const pregunta = `¿Eliminar la postulación a ${postulacion.empresa}? No se puede deshacer.`;
    if (window.confirm(pregunta)) {
      eliminar(postulacion.id);
      setFormularioAbierto(false);
    }
  }

  const accionesDeFila = {
    alEditar: abrirFormulario,
    alInsistir: (postulacion: Postulacion) => actualizar(registrarInsistencia(postulacion, hoy)),
    alCerrar: (postulacion: Postulacion) => actualizar({ ...postulacion, etapa: 'sinRespuesta' }),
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
        <Grupo titulo="Te toca a ti" elementos={porHacer} hoy={hoy} {...accionesDeFila} />
        <Grupo titulo="Esperando respuesta" elementos={enEspera} hoy={hoy} {...accionesDeFila} />
        <Grupo titulo="Cerradas" elementos={cerradas} hoy={hoy} {...accionesDeFila} />
        {origen === 'mias' && (
          <Respaldo postulaciones={postulaciones} hoy={hoy} alRestaurar={reemplazarTodas} />
        )}
      </main>
      {formularioAbierto && (
        <Formulario
          postulacion={enEdicion}
          hoy={hoy}
          alGuardar={guardar}
          alEliminar={confirmarEliminacion}
          alCancelar={() => setFormularioAbierto(false)}
        />
      )}
    </>
  );
}
