import Silueta from "./Silueta";
import s from "./Desfile.module.css";

/**
 * La imagen de la portada de usados. El stock cambia todos los días y sus
 * fotos son de garaje; una foto de catálogo sería un auto que quizás no hay.
 * Pasan los mismos dibujos que la persona elige en el paso 1 (Silueta.jsx),
 * de a uno, como autos que cruzan: cuenta "tenemos de todo tipo" sin
 * prometer un auto puntual (decisión del 5-dic-2026, opción A).
 *
 * Solo CSS: es parte de la portada, que llega armada desde el servidor.
 */
const TIPOS = ["sedan", "suv", "chico", "pickup"];

export default function Desfile() {
  return (
    <div className={s.desfile} aria-hidden="true">
      <div className={s.pista}>
        {TIPOS.map((tipo, i) => (
          <div key={tipo} className={s.auto} style={{ "--turno": i }}>
            <Silueta tipo={tipo} />
          </div>
        ))}
      </div>
      <div className={s.piso} />
    </div>
  );
}
