import s from "./Silueta.module.css";

/**
 * Dibujos de perfil de cada tipo de auto, para el paso 1 de usados. Las
 * fotos del stock son de un garaje y cambian todos los días, y un ícono chico
 * se perdía en la tarjeta: un dibujo propio, del mismo tamaño que las fotos
 * de 0km, deja las tarjetas parejas. Todos miran a la izquierda y apoyan en
 * la misma línea de piso (y = 48).
 */

const RUEDA = 8;

const TIPOS = {
  chico: {
    cuerpo:
      "M20 48V38q0-4 6-5l24-3 16-12q4-3 10-3h28q6 0 10 5l10 12q14 2 16 6v10h-12a10 10 0 0 0-20 0H54a10 10 0 0 0-20 0Z",
    vidrios: ["M56 30l13-10h17v10Z", "M90 20h14q4 0 7 4l5 6H90Z"],
    ruedas: [44, 118],
  },
  sedan: {
    cuerpo:
      "M10 48V38q0-4 6-5l28-3 16-12q4-3 10-3h30q6 0 10 4l12 10 24 2q4 1 4 5v10h-16a10 10 0 0 0-20 0H46a10 10 0 0 0-20 0Z",
    vidrios: ["M50 29l13-10h20v10Z", "M87 19h12q4 0 7 3l7 7H87Z"],
    ruedas: [36, 124],
  },
  suv: {
    cuerpo:
      "M14 48V34q0-4 6-5l20-3 12-14q3-3 8-3h62q6 0 9 5l9 14q6 2 6 8v12h-14a10 10 0 0 0-20 0H50a10 10 0 0 0-20 0Z",
    vidrios: ["M44 26l11-12h27v12Z", "M86 14h34q4 0 6 3l6 9H86Z"],
    ruedas: [40, 122],
  },
  pickup: {
    cuerpo:
      "M10 48V34q0-4 6-5l20-2 12-14q3-3 8-3h28q4 0 4 4v14h60q4 0 4 4v16h-16a10 10 0 0 0-20 0H48a10 10 0 0 0-20 0Z",
    vidrios: ["M40 27l11-12h31v12Z"],
    ruedas: [38, 126],
  },
};

export default function Silueta({ tipo }) {
  const t = TIPOS[tipo];
  return (
    <svg
      className={`${s.silueta} ${t ? "" : s.duda}`}
      viewBox="0 0 160 64"
      aria-hidden="true"
    >
      <ellipse className={s.sombra} cx="80" cy="57" rx="66" ry="4" />
      {t ? (
        <>
          <path className={s.cuerpo} d={t.cuerpo} />
          {t.vidrios.map((d) => (
            <path key={d} className={s.vidrio} d={d} />
          ))}
          {t.ruedas.map((x) => (
            <circle key={x} className={s.rueda} cx={x} cy="48" r={RUEDA} />
          ))}
        </>
      ) : (
        // "Todavía no sé": un auto punteado con una pregunta adentro
        <>
          <path className={s.cuerpo} d={TIPOS.suv.cuerpo} />
          <path
            className={s.pregunta}
            d="M74 24a6 6 0 1 1 9 5c-2 1-3 2-3 4v1M80 41h.01"
          />
        </>
      )}
    </svg>
  );
}
