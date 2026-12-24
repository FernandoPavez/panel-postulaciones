import type { DatosDelFormulario, Postulacion } from './tipos.ts';

export function crearPostulacion(datos: DatosDelFormulario): Postulacion {
  return { ...datos, id: crypto.randomUUID(), insistencias: 0 };
}

export function editarPostulacion(postulacion: Postulacion, datos: DatosDelFormulario): Postulacion {
  const huboNovedad =
    datos.etapa !== postulacion.etapa || datos.ultimoContacto !== postulacion.ultimoContacto;

  // Si la empresa respondió o el proceso avanzó, la cuenta de insistencias parte de nuevo.
  const insistencias = huboNovedad ? 0 : postulacion.insistencias;
  return { ...postulacion, ...datos, insistencias };
}

export function registrarInsistencia(postulacion: Postulacion, hoy: string): Postulacion {
  return {
    ...postulacion,
    ultimoContacto: hoy,
    insistencias: postulacion.insistencias + 1,
  };
}
