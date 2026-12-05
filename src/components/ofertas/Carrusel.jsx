"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { alTocar } from "./Eleccion";
import { Ic, ICONO_OPCION } from "./iconos";
import { AUTO_ELEGIDO } from "./transicion";
import Silueta from "./Silueta";
import s from "./Carrusel.module.css";

/**
 * Paso 1: las opciones en una sola fila que se desliza (modelos, planes o
 * tipos de usado). Al tocar una, el formulario pasa solo al paso 2 y el auto
 * viaja de su tarjeta a la vitrina (transicion.js).
 */
export default function Carrusel({
  campo,
  opciones,
  register,
  valorActual,
  avanzar,
  error,
}) {
  const fila = useRef(null);
  const [bordes, setBordes] = useState({ inicio: true, fin: false });

  function medir() {
    const el = fila.current;
    if (!el) return;
    setBordes({
      inicio: el.scrollLeft < 8,
      fin: el.scrollLeft + el.clientWidth >= el.scrollWidth - 8,
    });
  }

  useEffect(() => {
    const el = fila.current;
    if (!el) return;
    const observador = new ResizeObserver(() => medir());
    observador.observe(el);
    return () => observador.disconnect();
  }, []);

  function mover(sentido) {
    const el = fila.current;
    el?.scrollBy({ left: sentido * el.clientWidth * 0.75, behavior: "smooth" });
  }

  return (
    <div
      data-conserva
      className={s.carrusel}
      data-inicio={bordes.inicio || undefined}
      data-fin={bordes.fin || undefined}
    >
      <div
        ref={fila}
        className={s.fila}
        role="radiogroup"
        aria-invalid={Boolean(error)}
        onScroll={medir}
      >
        {opciones
          .filter((o) => !o.oculta)
          .map((o, i) => {
            const activa = valorActual === o.value;
            return (
              <label
                key={o.value}
                className={`${s.tarjeta} ${activa ? s.activa : ""}`}
                style={{ "--i": i }}
              >
                <input
                  type="radio"
                  value={o.value}
                  className={s.radio}
                  {...register(campo)}
                  onClick={(e) => alTocar(e, avanzar)}
                />
                <span
                  className={s.foto}
                  style={
                    activa ? { viewTransitionName: AUTO_ELEGIDO } : undefined
                  }
                >
                  {o.imagen ? (
                    <Image src={o.imagen.url} alt="" fill sizes="240px" />
                  ) : o.silueta ? (
                    <Silueta tipo={o.silueta} />
                  ) : (
                    <span className={s.icono}>
                      <Ic
                        nombre={ICONO_OPCION[o.value] || "pregunta"}
                        width="44"
                        height="44"
                        strokeWidth="1.4"
                      />
                    </span>
                  )}
                </span>
                <span className={s.texto}>
                  <span className={s.nombre}>{o.label}</span>
                  {/* Sin descripción del modelo ("Fastback de diseño…"): la
                    foto y el nombre alcanzan. En planes, la cuota sí suma. */}
                  {o.precio && (
                    <span className={s.precio}>
                      <small>Cuota desde</small> {o.precio}
                    </span>
                  )}
                </span>
                <span className={s.marca} aria-hidden="true">
                  <Ic nombre="check" width="14" height="14" strokeWidth="2.6" />
                </span>
              </label>
            );
          })}
      </div>

      <button
        type="button"
        className={`${s.flecha} ${s.flechaAtras}`}
        onClick={() => mover(-1)}
        aria-label="Ver anteriores"
        tabIndex={-1}
      >
        ←
      </button>
      <button
        type="button"
        className={`${s.flecha} ${s.flechaAdelante}`}
        onClick={() => mover(1)}
        aria-label="Ver más"
        tabIndex={-1}
      >
        →
      </button>
    </div>
  );
}
