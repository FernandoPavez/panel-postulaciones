import { ETAPAS, type Postulacion } from './tipos.ts';

export const CLAVE_DE_GUARDADO = 'panel-postulaciones';

export function leerPostulaciones(): Postulacion[] {
  const texto = localStorage.getItem(CLAVE_DE_GUARDADO);
  if (texto === null) {
    return [];
  }
  return JSON.parse(texto);
}

export function guardarPostulaciones(postulaciones: Postulacion[]): void {
  localStorage.setItem(CLAVE_DE_GUARDADO, JSON.stringify(postulaciones));
}

// Un respaldo es un archivo que alguien pudo editar o confundir con otro, por eso se revisa antes de usarlo.
export function leerRespaldo(texto: string): Postulacion[] {
  const contenido: unknown = JSON.parse(texto);
  if (!Array.isArray(contenido) || !contenido.every(esPostulacion)) {
    throw new Error('El archivo no tiene el formato de un respaldo.');
  }
  return contenido;
}

function esPostulacion(valor: unknown): valor is Postulacion {
  if (typeof valor !== 'object' || valor === null) {
    return false;
  }
  const posible = valor as Record<string, unknown>;
  const camposDeTexto = ['id', 'cargo', 'empresa', 'enlace', 'notas'];

  return (
    camposDeTexto.every((campo) => typeof posible[campo] === 'string') &&
    ETAPAS.some((etapa) => etapa === posible.etapa) &&
    esFecha(posible.fechaPostulacion) &&
    esFecha(posible.ultimoContacto) &&
    Number.isInteger(posible.insistencias)
  );
}

function esFecha(valor: unknown): boolean {
  return (
    typeof valor === 'string' &&
    /^\d{4}-\d{2}-\d{2}$/.test(valor) &&
    !Number.isNaN(Date.parse(valor))
  );
}
