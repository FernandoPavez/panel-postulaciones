import { diasEntre, sumarDias } from './fechas.ts';
import type { Postulacion } from './tipos.ts';

// Días de espera antes de insistir. Es un criterio personal: se ajusta aquí.
// Después de una entrevista o una prueba ya hay una conversación, por eso se espera menos.
const DIAS_DE_ESPERA = {
  enviada: 7,
  entrevista: 5,
  prueba: 5,
};

const MAXIMO_DE_INSISTENCIAS = 2;

export type Accion = 'insistir' | 'darPorCerrada' | 'responderOferta' | 'esperar' | 'ninguna';

export interface Seguimiento {
  accion: Accion;
  // Día en que se cumple la espera. Es null cuando no se espera respuesta de la empresa.
  fechaLimite: string | null;
  diasDeAtraso: number;
}

export function calcularSeguimiento(postulacion: Postulacion, hoy: string): Seguimiento {
  const { etapa, ultimoContacto, insistencias } = postulacion;

  if (etapa === 'rechazada' || etapa === 'sinRespuesta') {
    return { accion: 'ninguna', fechaLimite: null, diasDeAtraso: 0 };
  }
  if (etapa === 'oferta') {
    return { accion: 'responderOferta', fechaLimite: null, diasDeAtraso: 0 };
  }

  const fechaLimite = sumarDias(ultimoContacto, DIAS_DE_ESPERA[etapa]);
  if (hoy < fechaLimite) {
    return { accion: 'esperar', fechaLimite, diasDeAtraso: 0 };
  }

  const diasDeAtraso = diasEntre(fechaLimite, hoy);
  if (insistencias >= MAXIMO_DE_INSISTENCIAS) {
    return { accion: 'darPorCerrada', fechaLimite, diasDeAtraso };
  }
  return { accion: 'insistir', fechaLimite, diasDeAtraso };
}

export interface PostulacionConSeguimiento {
  postulacion: Postulacion;
  seguimiento: Seguimiento;
}

export interface Grupos {
  porHacer: PostulacionConSeguimiento[];
  enEspera: PostulacionConSeguimiento[];
  cerradas: PostulacionConSeguimiento[];
}

export function agrupar(postulaciones: Postulacion[], hoy: string): Grupos {
  const grupos: Grupos = { porHacer: [], enEspera: [], cerradas: [] };

  for (const postulacion of postulaciones) {
    const seguimiento = calcularSeguimiento(postulacion, hoy);
    const elemento = { postulacion, seguimiento };

    if (seguimiento.accion === 'ninguna') {
      grupos.cerradas.push(elemento);
    } else if (seguimiento.accion === 'esperar') {
      grupos.enEspera.push(elemento);
    } else {
      grupos.porHacer.push(elemento);
    }
  }

  grupos.porHacer.sort(compararPorFechaLimite);
  grupos.enEspera.sort(compararPorFechaLimite);
  return grupos;
}

// Las ofertas no tienen fecha límite y quedan primero, porque el texto vacío va antes que cualquier fecha.
function compararPorFechaLimite(a: PostulacionConSeguimiento, b: PostulacionConSeguimiento): number {
  const fechaA = a.seguimiento.fechaLimite ?? '';
  const fechaB = b.seguimiento.fechaLimite ?? '';
  return fechaA.localeCompare(fechaB);
}
