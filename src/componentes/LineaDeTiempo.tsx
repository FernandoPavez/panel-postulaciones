import { diasEntre, fechaCorta, sumarDias } from '../fechas.ts';
import type { Seguimiento } from '../seguimiento.ts';
import type { Postulacion } from '../tipos.ts';

const DIAS_ANTES = 28;
const DIAS_DESPUES = 14;
const DIAS_VISIBLES = DIAS_ANTES + DIAS_DESPUES;
const SEMANAS_DE_LA_ESCALA = [-28, -14, 0, 14];

// Convierte una fecha en un porcentaje del ancho. Lo que queda fuera se dibuja en el borde.
function calcularPosicion(fecha: string, hoy: string): number {
  const diasDesdeElInicio = diasEntre(sumarDias(hoy, -DIAS_ANTES), fecha);
  const porcentaje = (diasDesdeElInicio / DIAS_VISIBLES) * 100;
  return Math.min(100, Math.max(0, porcentaje));
}

function estaEnLaEscala(fecha: string, hoy: string): boolean {
  return fecha >= sumarDias(hoy, -DIAS_ANTES) && fecha <= sumarDias(hoy, DIAS_DESPUES);
}

export function EscalaDeFechas({ hoy }: { hoy: string }) {
  return (
    <div className="escala" aria-hidden="true">
      {SEMANAS_DE_LA_ESCALA.map((dias) => {
        const fecha = sumarDias(hoy, dias);
        return (
          <span key={dias} style={{ left: `${calcularPosicion(fecha, hoy)}%` }}>
            {dias === 0 ? 'Hoy' : fechaCorta(fecha)}
          </span>
        );
      })}
    </div>
  );
}

interface PropsDeLinea {
  postulacion: Postulacion;
  seguimiento: Seguimiento;
  hoy: string;
}

// Es un apoyo visual: el texto de la fila ya dice lo mismo, por eso se oculta a los lectores de pantalla.
export function LineaDeTiempo({ postulacion, seguimiento, hoy }: PropsDeLinea) {
  const { fechaPostulacion, ultimoContacto } = postulacion;
  const { fechaLimite, diasDeAtraso } = seguimiento;

  return (
    <div className="linea-de-tiempo" aria-hidden="true">
      <span className="marca-hoy" style={{ left: `${calcularPosicion(hoy, hoy)}%` }} />
      <Tramo clase="tramo-proceso" desde={fechaPostulacion} hasta={ultimoContacto} hoy={hoy} />
      {fechaLimite !== null && (
        <Tramo clase="tramo-espera" desde={ultimoContacto} hasta={fechaLimite} hoy={hoy} />
      )}
      {fechaLimite !== null && diasDeAtraso > 0 && (
        <Tramo clase="tramo-atraso" desde={fechaLimite} hasta={hoy} hoy={hoy} />
      )}
      {/* Un punto en el borde parecería una fecha exacta, por eso solo se dibuja si cabe. */}
      {estaEnLaEscala(ultimoContacto, hoy) && (
        <span
          className="marca-contacto"
          style={{ left: `${calcularPosicion(ultimoContacto, hoy)}%` }}
        />
      )}
    </div>
  );
}

interface PropsDeTramo {
  clase: string;
  desde: string;
  hasta: string;
  hoy: string;
}

function Tramo({ clase, desde, hasta, hoy }: PropsDeTramo) {
  const inicio = calcularPosicion(desde, hoy);
  const ancho = calcularPosicion(hasta, hoy) - inicio;
  // Un tramo que cae completo fuera de la escala dejaría una marca suelta en el borde.
  if (ancho === 0) {
    return null;
  }
  return <span className={`tramo ${clase}`} style={{ left: `${inicio}%`, width: `${ancho}%` }} />;
}
