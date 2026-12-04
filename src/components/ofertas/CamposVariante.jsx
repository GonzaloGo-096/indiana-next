"use client";

import { Campo, Seleccion, Texto } from "./campos";
import { MODELOS_0KM, FORMAS_DE_PAGO, PLANES, CUOTAS, TIPOS_DE_USADO } from "./opciones";
import styles from "./OfertaForm.module.css";

function Campos0km({ register, errors }) {
  return (
    <>
      <Campo id="modelo" label="Modelo que te interesa" error={errors.modelo?.message}>
        <Seleccion id="modelo" register={register} error={errors.modelo} opciones={MODELOS_0KM} />
      </Campo>
      <Campo id="pago" label="¿Cómo tenés pensado pagar?" error={errors.pago?.message}>
        <Seleccion id="pago" register={register} error={errors.pago} opciones={FORMAS_DE_PAGO} />
      </Campo>
    </>
  );
}

function CamposPlan({ register, errors }) {
  return (
    <>
      <Campo id="plan" label="Plan que te interesa" error={errors.plan?.message}>
        <Seleccion id="plan" register={register} error={errors.plan} opciones={PLANES} />
      </Campo>
      <Campo
        id="cuota"
        label="Para asesorarte mejor, ¿qué cuota mensual podés pagar?"
        error={errors.cuota?.message}
      >
        <Seleccion id="cuota" register={register} error={errors.cuota} opciones={CUOTAS} />
      </Campo>
    </>
  );
}

function CamposUsados({ register, errors, watch }) {
  const tipo = watch("tipo");
  const entrega = watch("entregaUsado");

  return (
    <>
      <Campo id="tipo" label="¿Qué tipo de auto buscás?" error={errors.tipo?.message}>
        <Seleccion id="tipo" register={register} error={errors.tipo} opciones={TIPOS_DE_USADO} />
      </Campo>
      {tipo === "stock" && (
        <Campo id="autoStock" label="¿Qué auto del stock?" error={errors.autoStock?.message}>
          <Texto
            id="autoStock"
            register={register}
            error={errors.autoStock}
            placeholder="Ej: Toyota Corolla 2021"
          />
        </Campo>
      )}
      <label className={styles.casilla}>
        <input type="checkbox" {...register("entregaUsado")} />
        Tengo un auto para entregar como parte de pago
      </label>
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

const POR_VARIANTE = {
  "0km": Campos0km,
  "plan-ahorro": CamposPlan,
  usados: CamposUsados,
};

/** Los campos propios de cada landing (los comunes están en OfertaForm). */
export default function CamposVariante({ variante, ...props }) {
  const Componente = POR_VARIANTE[variante];
  return Componente ? <Componente {...props} /> : null;
}

/** Valores iniciales: todo vacío, para que las listas muestren "Elegí una opción". */
export const VALORES_INICIALES = {
  "0km": { modelo: "", pago: "" },
  "plan-ahorro": { plan: "", cuota: "" },
  usados: { tipo: "", autoStock: "", entregaUsado: false, usadoEntrega: "" },
};
