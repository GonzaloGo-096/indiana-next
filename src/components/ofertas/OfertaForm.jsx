"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ofertaSchema } from "@/schemas/ofertaSchema";
import { createLogger } from "@/lib/logger";
import { Mosaico, Opciones } from "./Eleccion";
import { PasoContacto, PasoUsado } from "./PasoDatos";
import Resumen from "./Resumen";
import { PASOS, VALORES_INICIALES, pasoDeCampo } from "./pasos";
import { campanaDe } from "./campana";
import { CAMPO_TRAMPA, CLAVE_GRACIAS, ENDPOINT_CONSULTA } from "./consulta";
import { EVENTO_ELEGIR, ID_FORMULARIO } from "./elegir";
import styles from "./Pasos.module.css";

const log = createLogger("ofertas:formulario");

const ERROR_GENERAL =
  "No pudimos enviar tu consulta. Probá de nuevo o escribinos por WhatsApp.";

// Lo justo para ver la opción marcada antes de pasar al paso siguiente.
const PAUSA_AL_ELEGIR_MS = 220;

/** Lo que necesita la página de gracias, solo en esta pestaña (ver CLAVE_GRACIAS). */
function guardarParaGracias({ nombre, medio, celular, email }) {
  try {
    const primerNombre = nombre.trim().split(/\s+/)[0];
    sessionStorage.setItem(
      CLAVE_GRACIAS,
      JSON.stringify({ nombre: primerNombre, medio, celular, email }),
    );
  } catch {
    // Sin sessionStorage la página de gracias muestra el mensaje general.
  }
}

/**
 * Formulario de las landings en 3 pasos (pasos.js). `opciones` son las del
 * primer paso, con foto; `onEleccion` avisa qué eligió para mostrarlo en el
 * escenario de la portada.
 */
export default function OfertaForm({ variante, titulo, boton, opciones, onEleccion }) {
  const router = useRouter();
  const campana = useRef("");
  const trampa = useRef(null);
  const pregunta = useRef(null);
  const cambioDePaso = useRef(false);
  const [paso, setPaso] = useState(0);
  const [enviando, setEnviando] = useState(false);
  const [errorEnvio, setErrorEnvio] = useState("");

  const pasos = PASOS[variante];
  const actual = pasos[paso];
  const ultimo = paso === pasos.length - 1;
  const campoEleccion = pasos[0].campo;

  const schema = useMemo(() => ofertaSchema(variante), [variante]);
  const form = useForm({
    resolver: zodResolver(schema),
    defaultValues: { nombre: "", celular: "", medio: "whatsapp", email: "", ...VALORES_INICIALES[variante] },
  });
  const { register, handleSubmit, setValue, getValues, setError, trigger, watch, formState } = form;
  const { errors } = formState;
  const medio = watch("medio");
  const eleccion = watch(campoEleccion);
  const valorPaso = actual.campo ? watch(actual.campo) : undefined;

  useEffect(() => {
    campana.current = campanaDe(window.location.search);
  }, []);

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
        setPaso(1);
      }
    }
    window.addEventListener(EVENTO_ELEGIR, alElegir);
    return () => window.removeEventListener(EVENTO_ELEGIR, alElegir);
  }, [setValue, campoEleccion]);

  async function avanzar() {
    let ok = await trigger(actual.campos);
    // La regla cruzada del esquema solo corre con el formulario entero válido.
    if (actual.id === "entrega" && getValues("tipo") === "stock" && !getValues("autoStock").trim()) {
      setError("autoStock", { message: "Contanos qué auto" });
      ok = false;
    }
    if (!ok) return;
    cambioDePaso.current = true;
    setPaso((i) => Math.min(i + 1, pasos.length - 1));
  }

  function avanzarAlElegir() {
    setTimeout(avanzar, PAUSA_AL_ELEGIR_MS);
  }

  function irA(i) {
    cambioDePaso.current = true;
    setPaso(i);
  }

  // Si al enviar falla un dato de un paso anterior, se vuelve a ese paso.
  function alFallar(errores) {
    const primero = Object.keys(errores)[0];
    const i = pasoDeCampo(variante, primero);
    if (i >= 0 && i !== paso) irA(i);
  }

  async function enviar(datos) {
    setEnviando(true);
    setErrorEnvio("");
    try {
      const res = await fetch(ENDPOINT_CONSULTA, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...datos,
          variante,
          campana: campana.current,
          [CAMPO_TRAMPA]: trampa.current?.value || "",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (!res.ok || !json.ok) {
        setErrorEnvio(json.error || ERROR_GENERAL);
        return;
      }
      guardarParaGracias(datos);
      router.push(`/ofertas/${variante}/gracias`);
    } catch (error) {
      log.error("Falló el envío del formulario de la landing", { variante, mensaje: error?.message });
      setErrorEnvio(ERROR_GENERAL);
    } finally {
      setEnviando(false);
    }
  }

  // Enter en un paso intermedio avanza en vez de enviar.
  const alEnviar = ultimo
    ? handleSubmit(enviar, alFallar)
    : (e) => {
        e.preventDefault();
        avanzar();
      };

  const propsEleccion = { register, valorActual: valorPaso, avanzar: avanzarAlElegir };

  return (
    <form id={ID_FORMULARIO} className={styles.formulario} onSubmit={alEnviar} noValidate>
      <div className={styles.cabecera}>
        <p className={styles.etiqueta}>
          {titulo} · Paso {paso + 1} de {pasos.length}
        </p>
        <ol className={styles.progreso} aria-hidden>
          {pasos.map((p, i) => (
            <li key={p.id} className={i <= paso ? styles.progresoHecho : undefined} />
          ))}
        </ol>
      </div>

      <h2 ref={pregunta} tabIndex={-1} className={styles.pregunta}>
        {actual.pregunta}
      </h2>
      {actual.ayuda && <p className={styles.ayuda}>{actual.ayuda}</p>}

      {ultimo && <Resumen variante={variante} valores={getValues()} opciones={opciones} irA={irA} />}

      {actual.tipo === "mosaico" && (
        <Mosaico campo={actual.campo} opciones={opciones} error={errors[actual.campo]} {...propsEleccion} />
      )}
      {actual.tipo === "opciones" && (
        <Opciones campo={actual.campo} opciones={actual.opciones} {...propsEleccion} />
      )}
      {actual.tipo === "usado" && (
        <PasoUsado register={register} errors={errors} watch={watch} setValue={setValue} />
      )}
      {actual.tipo === "contacto" && <PasoContacto register={register} errors={errors} medio={medio} />}

      {actual.campo && errors[actual.campo] && (
        <p className={styles.error} role="alert">
          Elegí una opción para seguir
        </p>
      )}

      {/* Campo trampa: fuera de la vista y del teclado; solo un robot lo llena. */}
      <div className={styles.trampa} aria-hidden>
        <label>
          Sitio web
          <input ref={trampa} type="text" name={CAMPO_TRAMPA} tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      {errorEnvio && (
        <p className={styles.errorEnvio} role="alert">
          {errorEnvio}
        </p>
      )}

      <div className={styles.acciones}>
        {paso > 0 && (
          <button type="button" className={styles.volver} onClick={() => irA(paso - 1)}>
            Volver
          </button>
        )}
        {ultimo ? (
          <button type="submit" className={styles.siguiente} disabled={enviando}>
            {enviando ? "Enviando..." : boton}
          </button>
        ) : (
          <button type="button" className={styles.siguiente} onClick={avanzar}>
            Siguiente
          </button>
        )}
      </div>
      {ultimo && (
        <p className={styles.privacidad}>
          Tus datos solo los usa Indiana para contactarte, por el medio que elijas.
        </p>
      )}
    </form>
  );
}
