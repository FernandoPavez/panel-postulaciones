import { expect, test } from 'vitest';
import { diasEntre, sumarDias } from '../src/fechas.ts';

test('suma días pasando de un año a otro', () => {
  expect(sumarDias('2026-12-28', 7)).toBe('2027-01-04');
});

test('cuenta días completos aunque haya cambio de horario en Chile', () => {
  expect(diasEntre('2027-04-01', '2027-04-08')).toBe(7);
  expect(diasEntre('2027-09-01', '2027-09-08')).toBe(7);
});
