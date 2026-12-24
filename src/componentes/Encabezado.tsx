import type { PostulacionConSeguimiento } from '../seguimiento.ts';
import type { Origen } from '../usarOrigen.ts';

interface Props {
  origen: Origen;
  porHacer: PostulacionConSeguimiento[];
  total: number;
  alAgregar: () => void;
}

export function Encabezado({ origen, porHacer, total, alAgregar }: Props) {
  // El color del encabezado avisa si hay algo pendiente antes de leer el texto.
  const clase = porHacer.length > 0 ? 'encabezado con-pendientes' : 'encabezado';

  return (
    <header className={clase}>
      <div className="encabezado-contenido">
        <nav aria-label="Datos que se muestran">
          <a href="#ejemplo" aria-current={origen === 'ejemplo' ? 'page' : undefined}>
            Ejemplo
          </a>
          <a href="#mias" aria-current={origen === 'mias' ? 'page' : undefined}>
            Mis postulaciones
          </a>
        </nav>
        <h1>{redactarTitular(porHacer, total)}</h1>
        <div className="encabezado-pie">
          <p>
            {origen === 'ejemplo'
              ? 'Cargos y empresas inventados. Puedes probar los botones: al recargar, todo vuelve al inicio.'
              : 'Tus postulaciones se guardan solo en este navegador.'}
          </p>
          <button type="button" className="boton-principal" onClick={alAgregar}>
            Agregar postulación
          </button>
        </div>
      </div>
    </header>
  );
}

function redactarTitular(porHacer: PostulacionConSeguimiento[], total: number): string {
  if (total === 0) {
    return 'Agrega tu primera postulación';
  }

  const paraInsistir = porHacer.filter(({ seguimiento }) => seguimiento.accion === 'insistir');
  if (paraInsistir.length === 1) {
    return `Hoy conviene insistir con ${paraInsistir[0].postulacion.empresa}`;
  }
  if (paraInsistir.length > 1) {
    return `Hoy conviene insistir en ${paraInsistir.length} postulaciones`;
  }
  if (porHacer.length > 0) {
    return 'Hoy tienes decisiones pendientes';
  }
  return 'Hoy no hace falta insistir';
}
