/**
 * Íconos del formulario: trazos simples de 24×24, dibujados para este
 * formulario (sin librería). Heredan el color del texto (currentColor).
 */

function Icono({ children, ...rest }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...rest}
    >
      {children}
    </svg>
  );
}

const Ruedas = () => (
  <>
    <circle cx="7" cy="16.5" r="2" />
    <circle cx="17" cy="16.5" r="2" />
  </>
);

const TRAZOS = {
  auto: (
    <>
      <path d="M3 16.5v-4l2.5-4.5h13l2.5 4.5v4" />
      <path d="M3 12.5h18" />
      <Ruedas />
    </>
  ),
  hatch: (
    <>
      <path d="M5 16.5H3v-3.5l3-4h8l4 4h3v3.5h-2" />
      <path d="M9 16.5h6" />
      <Ruedas />
    </>
  ),
  sedan: (
    <>
      <path d="M5 16.5H2v-3l4-1.5 3-3h6l3 3 4 1.5v3h-3" />
      <path d="M9 16.5h6" />
      <Ruedas />
    </>
  ),
  suv: (
    <>
      <path d="M5 16.5H3V9l2-2h10l4 4.5h2v5h-2" />
      <path d="M9 16.5h6" />
      <Ruedas />
    </>
  ),
  pickup: (
    <>
      <path d="M5 16.5H2V12h3l2-4h6v4h9v4.5h-3" />
      <path d="M9 16.5h6" />
      <Ruedas />
    </>
  ),
  buscar: (
    <>
      <circle cx="11" cy="11" r="6" />
      <path d="m20 20-4.5-4.5" />
    </>
  ),
  pago: (
    <>
      <rect x="3" y="6" width="18" height="13" rx="2" />
      <path d="M3 10h18M7 15h3" />
    </>
  ),
  billete: (
    <>
      <rect x="2.5" y="6.5" width="19" height="11" rx="2" />
      <circle cx="12" cy="12" r="2.5" />
      <path d="M6 12h.01M18 12h.01" />
    </>
  ),
  cuotas: (
    <>
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M3.5 9.5h17M8 3v4M16 3v4M8 14h2M14 14h2" />
    </>
  ),
  cambio: (
    <>
      <path d="M4 8h13l-3-3M20 16H7l3 3" />
    </>
  ),
  pregunta: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .8-1 1.5v.4M12 17h.01" />
    </>
  ),
  usuario: (
    <>
      <circle cx="12" cy="8" r="4" />
      <path d="M4.5 20c.8-3.6 3.8-5.5 7.5-5.5s6.7 1.9 7.5 5.5" />
    </>
  ),
  telefono: (
    <path d="M5 4h3.5l1.5 4.5-2 1.5a11 11 0 0 0 6 6l1.5-2 4.5 1.5V19a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2Z" />
  ),
  whatsapp: (
    <>
      <path d="M4 20l1.3-3.9A8.5 8.5 0 1 1 8 19z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 1a4 4 0 0 1-2-2l1-1-1-2z" />
    </>
  ),
  mail: (
    <>
      <rect x="3" y="5.5" width="18" height="13" rx="2" />
      <path d="m3.5 7 8.5 6 8.5-6" />
    </>
  ),
  candado: (
    <>
      <rect x="5" y="10.5" width="14" height="10" rx="2" />
      <path d="M8 10.5V7.5a4 4 0 0 1 8 0v3" />
    </>
  ),
  reloj: (
    <>
      <circle cx="12" cy="12" r="9" />
      <path d="M12 7v5l3 2" />
    </>
  ),
  cruz: <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />,
  escudo: (
    <>
      <path d="M12 3 5 6v5.5c0 4.5 3 7.7 7 9.5 4-1.8 7-5 7-9.5V6z" />
      <path d="m9 12 2 2 4-4" />
    </>
  ),
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  lapiz: <path d="M4 20h4L19 9l-4-4L4 16v4ZM13.5 6.5l4 4" />,
  flechaAbajo: <path d="M12 4.5v15M6 13.5l6 6 6-6" />,
};

// Cuotas: tres barras, más llenas cuanto más alta la cuota.
function Nivel({ n }) {
  return (
    <Icono>
      {[6, 12, 18].map((x, i) => (
        <path
          key={x}
          d={`M${x} 19V${15 - i * 4.5}`}
          strokeWidth="2.6"
          strokeOpacity={i < n ? 1 : 0.25}
        />
      ))}
    </Icono>
  );
}

/** Ícono por nombre. Los niveles de cuota son "nivel1", "nivel2", "nivel3". */
export function Ic({ nombre, ...rest }) {
  const nivel = /^nivel(\d)$/.exec(nombre || "");
  if (nivel) return <Nivel n={Number(nivel[1])} />;
  const trazo = TRAZOS[nombre];
  return trazo ? <Icono {...rest}>{trazo}</Icono> : null;
}

/** Qué ícono lleva cada opción del formulario, según su valor. */
export const ICONO_OPCION = {
  contado: "billete",
  financiado: "cuotas",
  "usado-mas-diferencia": "cambio",
  "no-se": "pregunta",
  "hasta-250": "nivel1",
  "250-a-380": "nivel2",
  "mas-de-380": "nivel3",
  chico: "hatch",
  sedan: "sedan",
  suv: "suv",
  pickup: "pickup",
  stock: "buscar",
  whatsapp: "whatsapp",
  llamada: "telefono",
  mail: "mail",
};
