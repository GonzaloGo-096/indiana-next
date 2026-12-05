"use client";

import { useWatch } from "react-hook-form";
import { Botonera, Campo, Texto } from "./campos";
import { MEDIOS } from "./opciones";
import styles from "./Pasos.module.css";
import eleccion from "./Eleccion.module.css";

/** Paso 2 de usados: el auto del stock (si eligió uno) y el auto para entregar. */
export function PasoUsado({ register, errors, control, setValue }) {
  const tipo = useWatch({ control, name: "tipo" });
  const entrega = useWatch({ control, name: "entregaUsado" });

  return (
    <>
      {tipo === "stock" && (
        <Campo
          id="autoStock"
          label="¿Qué auto del stock viste?"
          error={errors.autoStock?.message}
        >
          <Texto
            id="autoStock"
            register={register}
            error={errors.autoStock}
            placeholder="Ej: Toyota Corolla 2021"
          />
        </Campo>
      )}
      <div
        className={eleccion.opciones}
        role="radiogroup"
        aria-label="¿Tenés un auto para entregar?"
      >
        {[
          { valor: true, texto: "Sí, tengo uno" },
          { valor: false, texto: "No" },
        ].map((o) => (
          <button
            key={o.texto}
            type="button"
            role="radio"
            aria-checked={entrega === o.valor}
            className={`${eleccion.opcion} ${entrega === o.valor ? eleccion.opcionActiva : ""}`}
            onClick={() =>
              setValue("entregaUsado", o.valor, { shouldDirty: true })
            }
          >
            {o.texto}
          </button>
        ))}
      </div>
      {entrega && (
        <Campo
          id="usadoEntrega"
          label="Marca, modelo y año de tu auto"
          error={errors.usadoEntrega?.message}
          opcional
        >
          <Texto
            id="usadoEntrega"
            register={register}
            error={errors.usadoEntrega}
            placeholder="Ej: Peugeot 208 2019"
          />
        </Campo>
      )}
    </>
  );
}

/** Último paso: quién es y cómo prefiere que lo contacten. */
export function PasoContacto({ register, errors, medio }) {
  return (
    <>
      <div className={styles.fila}>
        <Campo id="nombre" label="Nombre" error={errors.nombre?.message}>
          <Texto
            id="nombre"
            register={register}
            error={errors.nombre}
            autoComplete="given-name"
          />
        </Campo>
        <Campo
          id="celular"
          label="Celular (con característica)"
          error={errors.celular?.message}
        >
          <Texto
            id="celular"
            register={register}
            error={errors.celular}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="381 555 1234"
          />
        </Campo>
      </div>
      <Botonera
        name="medio"
        legend="¿Cómo preferís que te contactemos?"
        opciones={MEDIOS}
        register={register}
        valorActual={medio}
      />
      <Campo
        id="email"
        label="Email"
        error={errors.email?.message}
        opcional={medio !== "mail"}
      >
        <Texto
          id="email"
          register={register}
          error={errors.email}
          type="email"
          inputMode="email"
          autoComplete="email"
          placeholder="nombre@mail.com"
        />
      </Campo>
    </>
  );
}
