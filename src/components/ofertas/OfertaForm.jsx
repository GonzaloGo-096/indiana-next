"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ofertaSchema } from "@/schemas/ofertaSchema";
import { Mosaico, Opciones } from "./Eleccion";
import { PasoContacto, PasoUsado } from "./PasoDatos";
import Resumen from "./Resumen";
import Progreso, { Garantias } from "./Progreso";
import { PASOS, VALORES_INICIALES, pasoDeCampo } from "./pasos";
import { CAMPO_TRAMPA } from "./consulta";
import { useEnvio } from "./useEnvio";
import { EVENTO_ELEGIR, ID_FORMULARIO } from "./elegir";
import styles from "./Pasos.module.css";
import botones from "./Acciones.module.css";

// Lo justo para ver la opción marcada antes de pasar al paso siguiente.
const PAUSA_AL_ELEGIR_MS = 320;

/**
 * Formulario de las landings en 3 pasos (pasos.js). `opciones` son las del
 * primer paso, con foto; `onEleccion` avisa qué eligió para mostrarlo en el
 * escenario de la portada.
 */
export default function OfertaForm({
  variante,
  titulo,
  boton,
  opciones,
  onEleccion,
}) {
  const pregunta = useRef(null);
  const cambioDePaso = useRef(false);
  const [paso, setPaso] = useState(0);
  // Hacia dónde se desliza el paso nuevo: adelante entra por la derecha.
  const [haciaAtras, setHaciaAtras] = useState(false);
  const { enviar, enviando, errorEnvio, trampa } = useEnvio(variante);

  const pasos = PASOS[variante];
  const actual = pasos[paso];
  const ultimo = paso === pasos.length - 1;
  const campoEleccion = pasos[0].campo;

  const schema = useMemo(() => ofertaSchema(variante), [variante]);
  const form = useForm({
    resolver: zodResolver(schema),
    // Cada dato se revisa al salir del campo: el ✓ o el error aparecen ahí,
    // sin esperar al botón.
    mode: "onTouched",
    defaultValues: {
      nombre: "",
      celular: "",
      medio: "whatsapp",
      email: "",
      ...VALORES_INICIALES[variante],
    },
  });
  const {
    register,
    handleSubmit,
    setValue,
    getValues,
    setError,
    trigger,
    control,
    formState,
  } = form;
  const { errors } = formState;
  // useWatch y no watch: watch impide que el React Compiler optimice el componente.
  const medio = useWatch({ control, name: "medio" });
  const eleccion = useWatch({ control, name: campoEleccion });
  const valorCampo = useWatch({ control, name: actual.campo || campoEleccion });
  const valorPaso = actual.campo ? valorCampo : undefined;

  useEffect(() => {
    onEleccion?.(eleccion);
  }, [eleccion, onEleccion]);

  // Al cambiar de paso, el foco va a la nueva pregunta (lectores de pantalla y
  // teclado); en la primera carga no, para no mover la página.
  useEffect(() => {
    if (!cambioDePaso.current || !pregunta.current) return;
    pregunta.current.focus({ preventScroll: true });
    const { top } = pregunta.current.getBoundingClientRect();
    if (top < 0 || top > window.innerHeight * 0.6) {
      pregunta.current.scrollIntoView({ block: "center", behavior: "smooth" });
    }
  }, [paso]);

  // "Cotizar" en una tarjeta (o la barra del celular) completa el formulario.
  useEffect(() => {
    function alElegir(e) {
      const valores = e.detail || {};
      for (const [campo, valor] of Object.entries(valores)) {
        setValue(campo, valor, { shouldDirty: true });
      }
      if (campoEleccion in valores) {
        cambioDePaso.current = true;
        setHaciaAtras(false);
        setPaso(1);
      }
    }
    window.addEventListener(EVENTO_ELEGIR, alElegir);
    return () => window.removeEventListener(EVENTO_ELEGIR, alElegir);
  }, [setValue, campoEleccion]);

  async function avanzar() {
    let ok = await trigger(actual.campos);
    // La regla cruzada del esquema solo corre con el formulario entero válido.
    if (
      actual.id === "entrega" &&
      getValues("tipo") === "stock" &&
      !getValues("autoStock").trim()
    ) {
      setError("autoStock", { message: "Contanos qué auto" });
      ok = false;
    }
    if (!ok) return;
    cambioDePaso.current = true;
    setHaciaAtras(false);
    setPaso((i) => Math.min(i + 1, pasos.length - 1));
  }

  function avanzarAlElegir() {
    setTimeout(avanzar, PAUSA_AL_ELEGIR_MS);
  }

  function irA(i) {
    cambioDePaso.current = true;
    setHaciaAtras(i < paso);
    setPaso(i);
  }

  // Si al enviar falla un dato de un paso anterior, se vuelve a ese paso.
  function alFallar(errores) {
    const primero = Object.keys(errores)[0];
    const i = pasoDeCampo(variante, primero);
    if (i >= 0 && i !== paso) irA(i);
  }

  // Enter en un paso intermedio avanza en vez de enviar. handleSubmit se arma
  // acá, al enviar, y no en cada render (enviar y alFallar usan refs).
  function alEnviar(e) {
    if (ultimo) return handleSubmit(enviar, alFallar)(e);
    e.preventDefault();
    avanzar();
  }

  const propsEleccion = {
    register,
    valorActual: valorPaso,
    avanzar: avanzarAlElegir,
  };

  return (
    <form
      id={ID_FORMULARIO}
      className={styles.formulario}
      onSubmit={alEnviar}
      noValidate
    >
      <Progreso titulo={titulo} pasos={pasos} paso={paso} irA={irA} />

      {/* key: cada paso entra con una transición corta (Pasos.module.css). */}
      <div
        key={actual.id}
        className={`${styles.cuerpo} ${haciaAtras ? styles.cuerpoAtras : ""}`}
      >
        <h2 ref={pregunta} tabIndex={-1} className={styles.pregunta}>
          {actual.pregunta}
        </h2>
        {actual.ayuda && <p className={styles.ayuda}>{actual.ayuda}</p>}

        {ultimo && (
          <Resumen
            variante={variante}
            valores={getValues()}
            opciones={opciones}
            irA={irA}
          />
        )}

        {actual.tipo === "mosaico" && (
          <Mosaico
            campo={actual.campo}
            opciones={opciones}
            error={errors[actual.campo]}
            {...propsEleccion}
          />
        )}
        {actual.tipo === "opciones" && (
          <Opciones
            campo={actual.campo}
            opciones={actual.opciones}
            {...propsEleccion}
          />
        )}
        {actual.tipo === "usado" && (
          <PasoUsado
            register={register}
            errors={errors}
            control={control}
            setValue={setValue}
          />
        )}
        {actual.tipo === "contacto" && (
          <PasoContacto register={register} errors={errors} medio={medio} />
        )}

        {actual.campo && errors[actual.campo] && (
          <p className={styles.error} role="alert">
            Elegí una opción para seguir
          </p>
        )}
      </div>

      {/* Campo trampa: fuera de la vista y del teclado; solo un robot lo llena. */}
      <div className={styles.trampa} aria-hidden>
        <label>
          Sitio web
          <input
            ref={trampa}
            type="text"
            name={CAMPO_TRAMPA}
            tabIndex={-1}
            autoComplete="off"
          />
        </label>
      </div>

      {errorEnvio && (
        <p className={styles.errorEnvio} role="alert">
          {errorEnvio}
        </p>
      )}

      <div className={botones.acciones}>
        {paso > 0 && (
          <button
            type="button"
            className={botones.volver}
            onClick={() => irA(paso - 1)}
          >
            <span className={botones.flechaVolver} aria-hidden="true">
              ←
            </span>{" "}
            Volver
          </button>
        )}
        {ultimo ? (
          <button
            type="submit"
            className={botones.siguiente}
            disabled={enviando}
          >
            {enviando && (
              <span className={botones.ruedita} aria-hidden="true" />
            )}
            {enviando ? "Enviando..." : boton}
            {!enviando && (
              <span className={botones.flecha} aria-hidden="true">
                →
              </span>
            )}
          </button>
        ) : (
          <button type="button" className={botones.siguiente} onClick={avanzar}>
            Siguiente
            <span className={botones.flecha} aria-hidden="true">
              →
            </span>
          </button>
        )}
      </div>
      {/* Mismo lugar en todos los pasos: garantías, y en el último la
          aclaración de privacidad. Así el alto no cambia. */}
      {ultimo ? (
        <p className={styles.privacidad}>
          Tus datos solo los usa Indiana para contactarte, por el medio que
          elijas.
        </p>
      ) : (
        <Garantias />
      )}
    </form>
  );
}
