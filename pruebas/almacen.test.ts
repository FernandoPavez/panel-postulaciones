import { expect, test } from 'vitest';
import { leerRespaldo } from '../src/almacen.ts';
import { crearEjemplos } from '../src/ejemplos.ts';

test('recupera un respaldo válido', () => {
  const postulaciones = crearEjemplos('2027-01-20');
  expect(leerRespaldo(JSON.stringify(postulaciones))).toEqual(postulaciones);
});

test('rechaza archivos que no son un respaldo', () => {
  const [postulacion] = crearEjemplos('2027-01-20');
  expect(() => leerRespaldo('hola')).toThrow();
  expect(() => leerRespaldo('{"lista": []}')).toThrow();
  expect(() => leerRespaldo(JSON.stringify([{ ...postulacion, etapa: 'otra' }]))).toThrow();
  expect(() => leerRespaldo(JSON.stringify([{ ...postulacion, ultimoContacto: 'ayer' }]))).toThrow();
});
