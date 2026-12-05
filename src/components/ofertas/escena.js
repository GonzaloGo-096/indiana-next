/**
 * Las opciones del primer paso del formulario, con lo que necesita el
 * escenario de la portada: foto, nombre y para quién es.
 *
 * Se arman en el servidor (los datos de modelos y planes son grandes) y viajan
 * al navegador ya resueltas, como datos simples.
 *
 * "Para quién es" en vez de ficha técnica: es lo que hacen Tesla y Porsche en
 * sus reservas (investigación del 4-dic-2026, docs/landings-ofertas.md).
 */

import {
  getAllModelos,
  getModelo,
  getHomeCeroKmCardImage,
} from "@/data/modelos";
import { getAllPlanes, extraerModeloBase } from "@/data/planes";
import { formatPrice } from "@/utils/formatters";
import { TIPOS_DE_USADO } from "./opciones";

const USO_MODELO = {
  208: "Hatchback ágil para la ciudad",
  2008: "SUV compacto para ciudad y ruta",
  3008: "SUV mediano con tecnología y confort",
  408: "Fastback de diseño para viajar",
  5008: "SUV de 7 asientos para la familia",
  partner: "Utilitario compacto para trabajar",
  expert: "Furgón mediano de carga",
  boxer: "Utilitario grande para tu negocio",
};

const USO_TIPO = {
  chico: "Fácil de estacionar y económico",
  sedan: "Baúl grande y viajes cómodos",
  suv: "Más altura y espacio",
  pickup: "Para trabajo o campo",
  stock: "Ya viste uno en la web",
};

export const NO_SE_0KM = Object.freeze({
  value: "no-se",
  label: "Ayudame a elegir",
  uso: "Un asesor te recomienda según tu uso",
  imagen: null,
  foto: null,
});

/**
 * Las fotos recortadas de los modelos traen márgenes transparentes distintos
 * (el auto ocupa del 67% al 88% del ancho, medido el 5-dic-2026): lado a lado
 * se veían de tamaños dispares. Cloudinary recorta ese margen (e_trim) y así
 * todos llenan su lugar igual.
 *
 * El 408 es el único que mira hacia la izquierda: se espeja (a_hflip) hasta
 * tener una foto oficial en la misma posición que los demás.
 */
const ESPEJAR = new Set(["408"]);

function recortada(url, espejar) {
  if (!url?.includes("/image/upload/")) return url;
  const pasos = [espejar && "a_hflip", "e_trim"].filter(Boolean).join("/");
  return url.replace("/image/upload/", `/image/upload/${pasos}/`);
}

function imagenDe(modelo) {
  const img = getHomeCeroKmCardImage(modelo);
  if (!img) return null;
  return { url: recortada(img.url, ESPEJAR.has(modelo?.slug)), alt: img.alt };
}

/**
 * Foto de portada: la oficial de la marca, con el auto en un lugar real. Es lo
 * que distingue a los sitios oficiales (Peugeot, Line Up, Ruiz) de las landings
 * armadas con autos recortados sobre un fondo (investigación del 4-dic-2026).
 */
function fotoDe(modelo) {
  const mejor = FOTO_PORTADA[modelo?.slug];
  if (mejor) return { alt: `Peugeot ${modelo.nombre}`, ...mejor };
  const img = modelo?.heroImage;
  if (!img?.url) return null;
  return {
    url: img.url,
    alt: img.alt || `Peugeot ${modelo.nombre}`,
    foco: FOCO_FOTO[modelo.slug] || "50% 55%",
  };
}

/**
 * Fotos de galería que funcionan mejor que la de portada del modelo: el auto
 * abajo y al centro, con cielo o pared lisa arriba, donde va el título.
 * `inicial`: la que se ve antes de elegir nada.
 */
const CLOUDINARY = "https://res.cloudinary.com/drbeomhcu/image/upload";
const FOTO_PORTADA = {
  3008: {
    url: `${CLOUDINARY}/3008-galeria-4-desktop_am8cpv.webp`,
    foco: "50% 70%",
    inicial: true,
  },
  408: {
    url: `${CLOUDINARY}/408-galeria-4-desktop_eswlmd.webp`,
    foco: "42% 70%",
  },
  5008: {
    url: `${CLOUDINARY}/5008-galeria-1-desktop_ozrqvi.webp`,
    foco: "45% 70%",
  },
};

/**
 * Dónde está el auto en cada foto (posición horizontal y vertical). La foto se
 * recorta para llenar la columna, y sin esto el auto queda cortado cuando no
 * está en el centro. Medido a ojo sobre las fotos actuales.
 */
const FOCO_FOTO = {
  208: "66% 60%",
  boxer: "80% 60%",
  partner: "42% 60%",
};

function opciones0km() {
  return [
    ...getAllModelos().map((m) => ({
      value: m.slug,
      label: `Peugeot ${m.nombre}`,
      uso: USO_MODELO[m.slug] || "",
      imagen: imagenDe(m),
      foto: fotoDe(m),
    })),
    NO_SE_0KM,
  ];
}

function opcionesPlanes() {
  return [
    ...getAllPlanes().map((p) => ({
      value: p.id,
      label: p.plan,
      uso: p.modelos[0],
      precio: formatPrice(p.cuotas_desde),
      imagen: imagenDe(getModelo(extraerModeloBase(p.modelos[0]))),
      foto: fotoDe(getModelo(extraerModeloBase(p.modelos[0]))),
    })),
    {
      ...NO_SE_0KM,
      label: "Todavía no sé",
      uso: "Te ayudamos a elegir el plan",
    },
  ];
}

function opcionesUsados() {
  return TIPOS_DE_USADO.map((t) => ({
    ...t,
    uso: USO_TIPO[t.value] || "",
    imagen: null,
    foto: null,
  }));
}

const POR_VARIANTE = {
  "0km": opciones0km,
  "plan-ahorro": opcionesPlanes,
  usados: opcionesUsados,
};

/** Opciones del primer paso de una variante, listas para el navegador. */
export function opcionesEscena(variante) {
  return POR_VARIANTE[variante]?.() ?? [];
}
