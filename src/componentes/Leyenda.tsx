export function Leyenda() {
  return (
    <ul className="leyenda">
      <li>
        <span className="muestra tramo-proceso" />
        Desde que postulaste
      </li>
      <li>
        <span className="muestra tramo-espera" />
        Espera desde el último contacto
      </li>
      <li>
        <span className="muestra tramo-atraso" />
        Pasó el día para insistir
      </li>
    </ul>
  );
}
