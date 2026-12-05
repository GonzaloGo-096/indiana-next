/**
 * Ilustraciones animadas del paso a paso: pantallitas armadas con HTML y CSS
 * que cuentan cada paso (el asesor, el contacto, la cita). Se eligió esto y no un GIF o un video: pesan casi nada, se ven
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

function Contacto({ chat }) {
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
        <span className={`${c.globo} ${c.globo2}`}>{chat}</span>
        <span className={`${c.globo} ${c.globoMio}`}>¡Genial, gracias! ✓✓</span>
      </div>
    </div>
  );
}

const DIAS = Array.from({ length: 14 }, (_, i) => i + 8);

// El 12 de diciembre de 2026 cae sábado, como dice la cita
const DIA_CITA = 12;

function Agenda({ cita }) {
  return (
    <div className={c.agenda}>
      <div className={`${s.tarjeta} ${c.calendario}`}>
        <strong className={c.mes}>Diciembre</strong>
        <div className={c.dias}>
          {DIAS.map((d) => (
            <span key={d} className={d === DIA_CITA ? c.diaElegido : undefined}>
              {d}
            </span>
          ))}
        </div>
      </div>
      <div className={`${s.tarjeta} ${c.cita}`}>
        <span className={c.citaOk}>✓</span>
        <span>
          <strong>{cita}</strong>
          <small>Sábado {DIA_CITA} · 10:00 h</small>
        </span>
      </div>
    </div>
  );
}

const ESCENAS = {
  asesor: Asesor,
  contacto: Contacto,
  agenda: Agenda,
};

export default function Ilustracion({ escena, chat, cita }) {
  const Escena = ESCENAS[escena];
  if (!Escena) return null;
  return (
    <div className={s.escena} aria-hidden="true">
      <Escena chat={chat} cita={cita} />
    </div>
  );
}
