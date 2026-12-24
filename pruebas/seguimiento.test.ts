import { expect, test } from 'vitest';
import { editarPostulacion, registrarInsistencia } from '../src/cambios.ts';
import { agrupar, calcularSeguimiento } from '../src/seguimiento.ts';
import type { Postulacion } from '../src/tipos.ts';

const HOY = '2027-01-20';

function crear(cambios: Partial<Postulacion>): Postulacion {
  return {
    id: 'prueba',
    cargo: 'Desarrollador junior',
    empresa: 'Empresa inventada',
    etapa: 'enviada',
    fechaPostulacion: '2027-01-01',
    ultimoContacto: '2027-01-13',
    insistencias: 0,
    enlace: '',
    notas: '',
    ...cambios,
  };
}

test('una postulación enviada espera 7 días', () => {
  const unDiaAntes = calcularSeguimiento(crear({ ultimoContacto: '2027-01-14' }), HOY);
  expect(unDiaAntes.accion).toBe('esperar');
  expect(unDiaAntes.fechaLimite).toBe('2027-01-21');

  const justoHoy = calcularSeguimiento(crear({ ultimoContacto: '2027-01-13' }), HOY);
  expect(justoHoy).toEqual({ accion: 'insistir', fechaLimite: HOY, diasDeAtraso: 0 });
});

test('después de una entrevista espera 5 días', () => {
  const seguimiento = calcularSeguimiento(
    crear({ etapa: 'entrevista', ultimoContacto: '2027-01-13' }),
    HOY,
  );
  expect(seguimiento).toEqual({ accion: 'insistir', fechaLimite: '2027-01-18', diasDeAtraso: 2 });
});

test('no sugiere insistir antes de una entrevista agendada', () => {
  const seguimiento = calcularSeguimiento(
    crear({ etapa: 'entrevista', ultimoContacto: '2027-01-25' }),
    HOY,
  );
  expect(seguimiento.accion).toBe('esperar');
});

test('después de dos insistencias sin respuesta sugiere darla por cerrada', () => {
  expect(calcularSeguimiento(crear({ insistencias: 2 }), HOY).accion).toBe('darPorCerrada');
});

test('al insistir, la espera parte de nuevo', () => {
  const actualizada = registrarInsistencia(crear({}), HOY);
  expect(actualizada.insistencias).toBe(1);
  expect(calcularSeguimiento(actualizada, HOY).fechaLimite).toBe('2027-01-27');
});

test('las insistencias vuelven a cero solo si cambió la etapa o el contacto', () => {
  const original = crear({ insistencias: 1 });
  expect(editarPostulacion(original, { ...original, notas: 'Otra nota' }).insistencias).toBe(1);
  expect(editarPostulacion(original, { ...original, etapa: 'entrevista' }).insistencias).toBe(0);
});

test('agrupa y deja primero las ofertas y lo más atrasado', () => {
  const grupos = agrupar(
    [
      crear({ id: 'reciente', ultimoContacto: '2027-01-12' }),
      crear({ id: 'atrasada', ultimoContacto: '2027-01-05' }),
      crear({ id: 'oferta', etapa: 'oferta' }),
      crear({ id: 'espera', ultimoContacto: HOY }),
      crear({ id: 'cerrada', etapa: 'rechazada' }),
    ],
    HOY,
  );
  expect(grupos.porHacer.map(({ postulacion }) => postulacion.id)).toEqual([
    'oferta',
    'atrasada',
    'reciente',
  ]);
  expect(grupos.enEspera).toHaveLength(1);
  expect(grupos.cerradas).toHaveLength(1);
});
