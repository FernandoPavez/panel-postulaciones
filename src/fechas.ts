const MILISEGUNDOS_POR_DIA = 24 * 60 * 60 * 1000;

// Se usa la fecha local: toISOString() daría la fecha de mañana en las noches de Chile.
export function fechaDeHoy(): string {
  const ahora = new Date();
  const mes = String(ahora.getMonth() + 1).padStart(2, '0');
  const dia = String(ahora.getDate()).padStart(2, '0');
  return `${ahora.getFullYear()}-${mes}-${dia}`;
}

// Los cálculos van en UTC porque ahí todos los días duran 24 horas, sin cambio de horario.
export function sumarDias(fecha: string, dias: number): string {
  const resultado = new Date(fecha);
  resultado.setUTCDate(resultado.getUTCDate() + dias);
  return resultado.toISOString().slice(0, 10);
}

export function diasEntre(desde: string, hasta: string): number {
  return (Date.parse(hasta) - Date.parse(desde)) / MILISEGUNDOS_POR_DIA;
}

const formatoCorto = new Intl.DateTimeFormat('es-CL', {
  day: 'numeric',
  month: 'short',
  timeZone: 'UTC',
});

export function fechaCorta(fecha: string): string {
  return formatoCorto.format(new Date(fecha));
}

export function contarDias(dias: number): string {
  if (dias === 1) {
    return '1 día';
  }
  return `${dias} días`;
}
