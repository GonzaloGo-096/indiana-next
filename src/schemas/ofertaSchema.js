/**
 * Validación del formulario de las landings de Google Ads.
 *
 * La usan el formulario (navegador) y la ruta /api/ofertas/consulta
 * (servidor): el servidor no confía en lo que validó el navegador.
 *
 * El email es opcional, salvo que la persona elija que la contacten por mail
 * (decisión del 4-dic-2026: el informe lo pedía obligatorio y a la vez dudaba
 * de ofrecer el mail como medio).
 */

import { z } from "zod";
import {
  MEDIOS,
  MODELOS_0KM,
  FORMAS_DE_PAGO,
  PLANES,
  CUOTAS,
  TIPOS_DE_USADO,
  valores,
} from "@/components/ofertas/opciones";

const COMPLETA = "Completá este dato";

const elegir = (opciones) => z.enum(valores(opciones), { error: COMPLETA });

/** Celular argentino: entre 10 y 13 dígitos, con o sin 54, 9, 0 o 15. */
export function celularValido(texto) {
  const digitos = String(texto || "").replace(/\D/g, "");
  return digitos.length >= 10 && digitos.length <= 13;
}

const base = {
  nombre: z
    .string({ error: COMPLETA })
    .trim()
    .min(2, COMPLETA)
    .max(80, "Usá hasta 80 caracteres"),
  celular: z
    .string({ error: COMPLETA })
    .trim()
    .min(1, COMPLETA)
    .max(25, "Revisá el número")
    // Vacío ya lo marca min(1): un solo error por campo.
    .refine((v) => v === "" || celularValido(v), "Revisá el número"),
  medio: elegir(MEDIOS).default("whatsapp"),
  email: z.string().trim().max(120, "Revisá el mail").optional().default(""),
};

const porVariante = {
  "0km": {
    modelo: elegir(MODELOS_0KM),
    pago: elegir(FORMAS_DE_PAGO),
  },
  "plan-ahorro": {
    plan: elegir(PLANES),
    cuota: elegir(CUOTAS),
  },
  usados: {
    tipo: elegir(TIPOS_DE_USADO),
    autoStock: z
      .string()
      .trim()
      .max(120, "Usá hasta 120 caracteres")
      .optional()
      .default(""),
    // La misma pregunta que 0km; "Entrego mi usado" suma qué auto (opcional)
    pago: elegir(FORMAS_DE_PAGO),
    usadoEntrega: z
      .string()
      .trim()
      .max(120, "Usá hasta 120 caracteres")
      .optional()
      .default(""),
  },
};

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function reglasCruzadas(datos, ctx) {
  if (datos.email && !EMAIL.test(datos.email)) {
    ctx.addIssue({
      code: "custom",
      path: ["email"],
      message: "Revisá el mail",
    });
  } else if (datos.medio === "mail" && !datos.email) {
    ctx.addIssue({ code: "custom", path: ["email"], message: COMPLETA });
  }
  if (datos.tipo === "stock" && !datos.autoStock) {
    ctx.addIssue({
      code: "custom",
      path: ["autoStock"],
      message: "Contanos qué auto",
    });
  }
}

/** El esquema de una variante ("0km", "plan-ahorro" o "usados"). */
export function ofertaSchema(variante) {
  const extra = porVariante[variante];
  if (!extra) throw new Error(`Variante de oferta desconocida: ${variante}`);
  return z.object({ ...base, ...extra }).superRefine(reglasCruzadas);
}

export const VARIANTES_CON_FORMULARIO = Object.freeze(Object.keys(porVariante));
