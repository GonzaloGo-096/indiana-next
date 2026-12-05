"use client";

import { useWatch } from "react-hook-form";
import { Botonera, Campo, Texto } from "./campos";
import { MEDIOS } from "./opciones";
import { Opciones } from "./Eleccion";
import s from "./PasoDatos.module.css";

const ENTREGA = "usado-mas-diferencia";

/**
 * Paso 2 de usados: la forma de compra, como en 0km. Si elige "Entrego mi
 * usado + diferencia" no avanza solo: aparece el campo para contar qué auto
 * entrega (opcional), y sigue con el botón.
 */
export function PasoUsado({ actual, errors, control, propsEleccion }) {
  const pago = useWatch({ control, name: actual.campo });
  const { register, avanzar } = propsEleccion;
  return (
    <>
      <Opciones
        campo={actual.campo}
        opciones={actual.opciones}
        {...propsEleccion}
        avanzar={(valor) => valor !== ENTREGA && avanzar()}
        className={s.enDos}
      />
      {pago === ENTREGA && (
        <Campo
          id="usadoEntrega"
          label="Marca, modelo y año de tu auto"
          icono="auto"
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

/**
 * Último paso. Primero cómo prefiere que lo contacten (un toque, sin
 * escribir), después nombre y celular, y el mail al final: obligatorio solo
 * si eligió mail.
 */
export function PasoContacto({ register, errors, medio }) {
  return (
    <>
      <Botonera
        name="medio"
        legend="¿Cómo preferís que te contactemos?"
        opciones={MEDIOS}
        register={register}
        valorActual={medio}
        leyendaOculta
      />
      <Campo
        id="nombre"
        label="Tu nombre"
        icono="usuario"
        error={errors.nombre?.message}
      >
        <Texto
          id="nombre"
          register={register}
          error={errors.nombre}
          autoComplete="given-name"
        />
      </Campo>
      <Campo
        id="celular"
        label="Celular con característica"
        icono="telefono"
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
      <Campo
        id="email"
        label="Email"
        icono="mail"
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
