export const NOMBRES_DE_ETAPA = {
  enviada: 'Enviada',
  entrevista: 'Entrevista',
  prueba: 'Prueba técnica',
  oferta: 'Oferta',
  rechazada: 'Rechazada',
  sinRespuesta: 'Sin respuesta',
};

export type Etapa = keyof typeof NOMBRES_DE_ETAPA;

export const ETAPAS = Object.keys(NOMBRES_DE_ETAPA) as Etapa[];

// Las fechas son textos como '2027-01-15'. Así se guardan sin conversión y se ordenan como texto.
export interface Postulacion {
  id: string;
  cargo: string;
  empresa: string;
  etapa: Etapa;
  fechaPostulacion: string;
  // Si hay una entrevista agendada, es la fecha de esa entrevista.
  ultimoContacto: string;
  // Veces que insistí desde la última respuesta de la empresa.
  insistencias: number;
  enlace: string;
  notas: string;
}

// Lo que se escribe en el formulario. El resto lo completa el programa.
export type DatosDelFormulario = Omit<Postulacion, 'id' | 'insistencias'>;
