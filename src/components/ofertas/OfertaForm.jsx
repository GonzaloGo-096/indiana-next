"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useForm, useWatch } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ofertaSchema } from "@/schemas/ofertaSchema";
import ContenidoPaso from "./ContenidoPaso";
import Vitrina, { precargarVitrina } from "./Vitrina";
import { conTransicion, movimientoReducido } from "./transicion";
import { respuestasPorPaso } from "./respuestas";
import Progreso, { Garantias } from "./Progreso";
import { PASOS, VALORES_INICIALES, pasoDeCampo } from "./pasos";
import { CAMPO_TRAMPA } from "./consulta";
import { useEnvio } from "./useEnvio";
import { EVENTO_ELEGIR, ID_FORMULARIO } from "./elegir";
import styles from "./Pasos.module.css";
import Acciones from "./Acciones";

// Lo justo para ver la opción marcada antes de pasar al paso siguiente.
const PAUSA_AL_ELEGIR_MS = 320;

/**
 * Formulario de las landings en 3 pasos (pasos.js): arriba los pasos; en el
 * primero, las opciones en fila; en el segundo y el tercero, lo elegido en
 * una vitrina a la izquierda y el paso a la derecha. `onEleccion` avisa qué
 * eligió, para el color de fondo de la sección.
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
  // Mientras el paso actual se va: a qué paso se pasa cuando termine de irse.
  const [saliendo, setSaliendo] = useState(null);
  const { enviar, enviando, errorEnvio, trampa } = useEnvio(variante);

  const pasos = PASOS[variante];
  const actual = pasos[paso];
  const ultimo = paso === pasos.length - 1;
  const campoEleccion = pasos[0].campo;

  const schema = useMemo(() => ofertaSchema(variante), [variante]);
  const form = useForm({
    resolver: zodResolver(schema),
    // Errores al apretar el botón, no al pasar por un campo vacío: el paso de
    // contacto arrancaba en rojo. Lo escrito se revisa al salir (registrar).
    mode: "onSubmit",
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
    clearErrors,
    getFieldState,
    control,
    formState,
  } = form;

  // Con algo escrito se revisa al salir; vacío, no. Si ya está en rojo, se
  // revisa mientras se corrige, así el error se va apenas queda bien.
  function registrar(nombre, opciones) {
    return register(nombre, {
      ...opciones,
      onBlur: (e) => {
        if (e.target.value) trigger(nombre);
      },
      onChange: () => {
        if (getFieldState(nombre).error) trigger(nombre);
      },
    });
  }
  const { errors } = formState;
  // useWatch y no watch: watch impide que el React Compiler optimice el componente.
  const medio = useWatch({ control, name: "medio" });
  const eleccion = useWatch({ control, name: campoEleccion });
  const valorCampo = useWatch({ control, name: actual.campo || campoEleccion });
  const valorPaso = actual.campo ? valorCampo : undefined;
  const elegida = opciones.find((o) => o.value === eleccion);

  // La foto de la vitrina empieza a bajar apenas elige (Vitrina.jsx)
  const vitrinaLista = useRef(null);
  useEffect(() => {
    onEleccion?.(eleccion);
    vitrinaLista.current = precargarVitrina(elegida);
  }, [eleccion, elegida, onEleccion]);

  // Al cambiar de paso, el foco va a la nueva pregunta (lectores de pantalla y
  // teclado) y la sección entera queda a la vista; en la primera carga no,
  // para no mover la página.
  useEffect(() => {
    if (!cambioDePaso.current || !pregunta.current) return;
    pregunta.current.focus({ preventScroll: true });
    const seccion = pregunta.current.closest("section");
    if (seccion && Math.abs(seccion.getBoundingClientRect().top) > 40) {
      seccion.scrollIntoView({ block: "start", behavior: "smooth" });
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
        conTransicion(() => setPaso(1));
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
    cambiarA(Math.min(paso + 1, pasos.length - 1));
  }

  function avanzarAlElegir() {
    setTimeout(avanzar, PAUSA_AL_ELEGIR_MS);
  }

  // Cambiar de paso en dos tiempos: primero se va lo que hay (la salida,
  // Pasos.module.css) y, cuando terminó, entra el paso nuevo. Nada se
  // superpone ni parpadea. Con movimiento reducido, de una vez.
  function cambiarA(i) {
    if (i === paso || saliendo) return;
    cambioDePaso.current = true;
    // Al llegar al último paso, sus campos arrancan limpios aunque antes se
    // haya intentado enviar y se haya vuelto atrás.
    if (i === pasos.length - 1 && i > paso) clearErrors(pasos[i].campos);
    if (movimientoReducido()) {
      setHaciaAtras(i < paso);
      setPaso(i);
      return;
    }
    setSaliendo({ destino: i, atras: i < paso });
  }

  function alTerminarSalida(e) {
    // Las piezas de adentro también avisan cuando terminan de entrar.
    if (e.target !== e.currentTarget || !saliendo) return;
    const { destino, atras } = saliendo;
    Promise.resolve(vitrinaLista.current).then(() =>
      conTransicion(() => {
        setHaciaAtras(atras);
        setPaso(destino);
        setSaliendo(null);
      })
    );
  }

  // Si al enviar falla un dato de un paso anterior, se vuelve a ese paso.
  function alFallar(errores) {
    const primero = Object.keys(errores)[0];
    const i = pasoDeCampo(variante, primero);
    if (i >= 0 && i !== paso) cambiarA(i);
  }

  // Enter en un paso intermedio avanza en vez de enviar. handleSubmit se arma
  // acá, al enviar, y no en cada render (enviar y alFallar usan refs).
  function alEnviar(e) {
    if (ultimo) return handleSubmit(enviar, alFallar)(e);
    e.preventDefault();
    avanzar();
  }

  const propsEleccion = {
    register: registrar,
    valorActual: valorPaso,
    avanzar: avanzarAlElegir,
  };

  return (
    <form
      id={ID_FORMULARIO}
      className={styles.formulario}
      aria-label={titulo}
      onSubmit={alEnviar}
      noValidate
    >
      <Progreso
        pasos={pasos}
        paso={paso}
        irA={cambiarA}
        respuestas={respuestasPorPaso(variante, getValues(), opciones)}
      />

      <div
        className={`${styles.cuerpo} ${elegida && paso > 0 ? styles.dividido : ""}`}
      >
        {paso > 0 && <Vitrina opcion={elegida} alCambiar={() => cambiarA(0)} />}

        {/* key: cada paso entra con una transición corta (Pasos.module.css).
            La vitrina queda afuera: no se vuelve a armar entre los pasos 2 y 3. */}
        <div
          key={actual.id}
          className={`${styles.panel} ${haciaAtras ? styles.panelAtras : ""} ${saliendo ? (saliendo.atras ? styles.saleAtras : styles.sale) : ""}`}
          data-saliendo={saliendo ? "" : undefined}
          onAnimationEnd={alTerminarSalida}
        >
          {/* El número une la pregunta con el encabezado de pasos */}
          <p className={styles.numero}>
            Paso {paso + 1} de {pasos.length}
          </p>
          <h2 ref={pregunta} tabIndex={-1} className={styles.pregunta}>
            {actual.pregunta}
          </h2>
          {actual.ayuda && <p className={styles.ayuda}>{actual.ayuda}</p>}
          <ContenidoPaso
            actual={actual}
            opciones={opciones}
            register={registrar}
            errors={errors}
            control={control}
            setValue={setValue}
            medio={medio}
            propsEleccion={propsEleccion}
          />
        </div>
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

      <Acciones
        paso={paso}
        ultimo={ultimo}
        listo={!actual.campo || Boolean(valorPaso)}
        enviando={enviando}
        boton={boton}
        destino={pasos[paso + 1]?.etiqueta}
        alVolver={() => cambiarA(paso - 1)}
        alAvanzar={avanzar}
      />
      {/* Mismo lugar en todos los pasos: garantías (o el aviso de que falta
          elegir), y en el último la aclaración de privacidad. Así el alto
          no cambia. */}
      {ultimo ? (
        <p className={styles.privacidad}>
          Tus datos solo los usa Indiana para contactarte, por el medio que
          elijas.
        </p>
      ) : actual.campo && errors[actual.campo] ? (
        // Ocupa el lugar de las garantías: el aviso no agrega alto
        <p className={styles.error} role="alert">
          Elegí una opción para seguir
        </p>
      ) : (
        <Garantias />
      )}
    </form>
  );
}
