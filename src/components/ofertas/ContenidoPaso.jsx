"use client";

import Carrusel from "./Carrusel";
import { Opciones } from "./Eleccion";
import { PasoContacto, PasoUsado } from "./PasoDatos";

/** Lo que se completa en cada paso, según su tipo (pasos.js). */
export default function ContenidoPaso({
  actual,
  opciones,
  register,
  errors,
  control,
  setValue,
  medio,
  propsEleccion,
}) {
  switch (actual.tipo) {
    case "mosaico":
      return (
        <Carrusel
          campo={actual.campo}
          opciones={opciones}
          error={errors[actual.campo]}
          {...propsEleccion}
        />
      );
    case "opciones":
      return (
        <Opciones
          campo={actual.campo}
          opciones={actual.opciones}
          {...propsEleccion}
        />
      );
    case "usado":
      return (
        <PasoUsado
          actual={actual}
          errors={errors}
          control={control}
          propsEleccion={propsEleccion}
        />
      );
    case "contacto":
      return <PasoContacto register={register} errors={errors} medio={medio} />;
    default:
      return null;
  }
}
