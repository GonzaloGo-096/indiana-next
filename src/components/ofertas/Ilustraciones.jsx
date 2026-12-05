/**
 * Ilustraciones animadas del paso a paso: pantallitas armadas con HTML y CSS
 * que cuentan cada paso (completar el formulario, el asesor, el contacto, la
 * cita). Se eligió esto y no un GIF o un video: pesan casi nada, se ven
 * nítidas en cualquier pantalla y respetan "reducir movimiento" (se ven
 * quietas, en su estado final).
 *
 * Son decorativas (aria-hidden): el título y el texto del paso ya lo cuentan.
 * "Ana" y los mensajes son de ejemplo, no conversaciones reales.
 */

import s from "./Ilustraciones.module.css";
import a from "./IlustracionesAsesor.module.css";
import c from "./IlustracionesChat.module.css";

function Persona() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="9" r="4" fill="currentColor" />
      <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" fill="currentColor" />
    </svg>
  );
}

function Formulario() {
  return (
    <div className={`${s.tarjeta} ${s.form}`}>
      <div className={s.barras}>
        <i />
        <i />
        <i />
      </div>
      <span className={s.linea} />
      <div className={s.fichas}>
        <i />
        <i className={s.fichaElegida} />
        <i />
      </div>
      <div className={s.campo}>
        <span className={s.tipeo}>Ana</span>
      </div>
      <div className={s.campo}>
        <span className={`${s.tipeo} ${s.tipeoLargo}`}>381 555 1234</span>
      </div>
      <span className={s.boton}>
        <span className={s.botonTexto}>Solicitar asesor</span>
        <span className={s.botonListo}>✓ Enviado</span>
      </span>
    </div>
  );
}

const ORBITA = [0, 1, 2, 3, 4];

function Asesor() {
  return (
    <div className={a.asesor}>
      <div className={a.orbita}>
        <span className={a.pulso} />
        {ORBITA.map((i) => (
          <span
            key={i}
            className={`${a.persona} ${i === 2 ? a.personaElegida : ""}`}
            style={{ "--i": i }}
          >
            <Persona />
          </span>
        ))}
      </div>
      <div className={`${s.tarjeta} ${a.asignado}`}>
        <span className={a.asignadoFoto}>
          <Persona />
        </span>
        <span className={a.asignadoTexto}>
          <strong>Tu asesor</strong>
          <small>Indiana · Peugeot</small>
        </span>
        <span className={a.asignadoOk}>✓</span>
      </div>
    </div>
  );
}

function Contacto() {
  return (
    <div className={`${s.tarjeta} ${c.chat}`}>
      <div className={c.chatCabecera}>
        <span className={c.chatAvatar}>IP</span>
        <span>
          <strong>Indiana Peugeot</strong>
          <small>en línea</small>
        </span>
      </div>
      <div className={c.mensajes}>
        <span className={c.escribiendo}>
          <i />
          <i />
          <i />
        </span>
        <span className={`${c.globo} ${c.globo1}`}>
          ¡Hola Ana! Soy tu asesor de Indiana 👋
        </span>
        <span className={`${c.globo} ${c.globo2}`}>
          Te paso precio y financiación del 408.
        </span>
        <span className={`${c.globo} ${c.globoMio}`}>¡Genial, gracias! ✓✓</span>
      </div>
    </div>
  );
}

const DIAS = Array.from({ length: 14 }, (_, i) => i + 8);

function Agenda() {
  return (
    <div className={c.agenda}>
      <div className={`${s.tarjeta} ${c.calendario}`}>
        <strong className={c.mes}>Diciembre</strong>
        <div className={c.dias}>
          {DIAS.map((d) => (
            <span key={d} className={d === 13 ? c.diaElegido : undefined}>
              {d}
            </span>
          ))}
        </div>
      </div>
      <div className={`${s.tarjeta} ${c.cita}`}>
        <span className={c.citaOk}>✓</span>
        <span>
          <strong>Test drive</strong>
          <small>Sábado 13 · 10:00 h</small>
        </span>
      </div>
    </div>
  );
}

const ESCENAS = {
  formulario: Formulario,
  asesor: Asesor,
  contacto: Contacto,
  agenda: Agenda,
};

export default function Ilustracion({ escena }) {
  const Escena = ESCENAS[escena];
  if (!Escena) return null;
  return (
    <div className={s.escena} aria-hidden="true">
      <Escena />
    </div>
  );
}
