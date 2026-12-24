import { sumarDias } from './fechas.ts';
import type { Etapa, Postulacion } from './tipos.ts';

interface Ejemplo {
  cargo: string;
  empresa: string;
  etapa: Etapa;
  // Días contados hacia atrás desde hoy. Un número negativo es una fecha futura.
  postuleHace: number;
  contactoHace: number;
  insistencias: number;
  notas: string;
}

// Cargos y empresas inventados.
const EJEMPLOS: Ejemplo[] = [
  {
    cargo: 'Desarrollador frontend junior',
    empresa: 'Nubeluz Software',
    etapa: 'enviada',
    postuleHace: 11,
    contactoHace: 11,
    insistencias: 0,
    notas: 'Piden React y TypeScript.',
  },
  {
    cargo: 'Desarrollador web junior',
    empresa: 'Taller Quiltro Digital',
    etapa: 'entrevista',
    postuleHace: 20,
    contactoHace: 6,
    insistencias: 0,
    notas: 'Quedaron de avisar el resultado por correo.',
  },
  {
    cargo: 'Programador trainee',
    empresa: 'Banco Mirasol',
    etapa: 'enviada',
    postuleHace: 25,
    contactoHace: 9,
    insistencias: 2,
    notas: '',
  },
  {
    cargo: 'Desarrollador full stack junior',
    empresa: 'Logística Tres Puentes',
    etapa: 'oferta',
    postuleHace: 27,
    contactoHace: 1,
    insistencias: 0,
    notas: 'Esperan mi respuesta esta semana.',
  },
  {
    cargo: 'Desarrollador React junior',
    empresa: 'Clínica Aromo',
    etapa: 'prueba',
    postuleHace: 16,
    contactoHace: 3,
    insistencias: 0,
    notas: 'Entregué la prueba: una lista con filtros.',
  },
  {
    cargo: 'Analista programador',
    empresa: 'Seguros Pehuén Azul',
    etapa: 'entrevista',
    postuleHace: 13,
    contactoHace: -4,
    insistencias: 0,
    notas: 'Entrevista por videollamada con el equipo.',
  },
  {
    cargo: 'Desarrollador backend junior',
    empresa: 'Mercado Totoral',
    etapa: 'enviada',
    postuleHace: 12,
    contactoHace: 2,
    insistencias: 1,
    notas: '',
  },
  {
    cargo: 'Soporte y desarrollo web',
    empresa: 'Colegio Los Coigües del Sur',
    etapa: 'enviada',
    postuleHace: 4,
    contactoHace: 4,
    insistencias: 0,
    notas: '',
  },
  {
    cargo: 'Desarrollador JavaScript',
    empresa: 'Estudio Marea Baja',
    etapa: 'rechazada',
    postuleHace: 26,
    contactoHace: 8,
    insistencias: 0,
    notas: 'Buscaban más experiencia con Node.',
  },
  {
    cargo: 'Practicante de desarrollo',
    empresa: 'Transportes Ñandú Veloz',
    etapa: 'sinRespuesta',
    postuleHace: 28,
    contactoHace: 10,
    insistencias: 2,
    notas: '',
  },
];

// Las fechas dependen de hoy para que la muestra no envejezca.
export function crearEjemplos(hoy: string): Postulacion[] {
  return EJEMPLOS.map((ejemplo, indice) => ({
    id: `ejemplo-${indice}`,
    cargo: ejemplo.cargo,
    empresa: ejemplo.empresa,
    etapa: ejemplo.etapa,
    fechaPostulacion: sumarDias(hoy, -ejemplo.postuleHace),
    ultimoContacto: sumarDias(hoy, -ejemplo.contactoHace),
    insistencias: ejemplo.insistencias,
    enlace: '',
    notas: ejemplo.notas,
  }));
}
