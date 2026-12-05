/**
 * @vitest-environment jsdom
 *
 * Qué mide el formulario de las landings y qué nunca manda.
 */
import { describe, it, expect, beforeEach, vi } from "vitest";
import {
  crearMedidorDePasos,
  formIdDe,
  itemDeConsulta,
  medirEnvio,
  medirError,
  tipoDeError,
} from "../medicion";
import { FORM_IDS } from "@/lib/analytics/events";
import { VARIANTE_SLUGS } from "../variantes";

const eventos = () =>
  window.dataLayer.filter((e) => e.event !== "generate_lead");
const leads = () => window.dataLayer.filter((e) => e.event === "generate_lead");

beforeEach(() => {
  window.dataLayer = [];
  window.history.pushState({}, "", "/ofertas/0km");
  vi.spyOn(console, "debug").mockImplementation(() => {});
});

describe("medición del formulario de las landings", () => {
  it("cada landing tiene su form_id registrado", () => {
    for (const v of VARIANTE_SLUGS)
      expect(Object.values(FORM_IDS)).toContain(formIdDe(v));
  });

  it("cada paso se cuenta una sola vez, aunque vuelva atrás y avance de nuevo", () => {
    const medir = crearMedidorDePasos("0km");
    medir(0, "modelo");
    medir(1, "pago");
    medir(0, "modelo");
    expect(eventos().map((e) => [e.event, e.step_number, e.step_name])).toEqual(
      [
        ["form_step", 1, "modelo"],
        ["form_step", 2, "pago"],
      ]
    );
    expect(eventos()[0].location).toBe("ofertas");
  });

  it("el envío manda lo elegido como item y la referencia, nunca lo escrito", () => {
    medirEnvio(
      "0km",
      {
        modelo: "208",
        pago: "contado",
        nombre: "Ana",
        celular: "3815551234",
        email: "a@b.c",
      },
      "K7Q2M"
    );
    const [ev] = eventos();
    expect(ev).toMatchObject({
      event: "form_submit",
      form_id: "oferta-0km",
      lead_ref: "K7Q2M",
      item_id: "208",
      item_category: "0km",
    });
    expect(ev.item_name).toMatch(/208/);
    expect(JSON.stringify(window.dataLayer)).not.toMatch(
      /Ana|3815551234|a@b\.c/
    );
  });

  it("el envío cuenta como contacto (generate_lead con lead_source form)", () => {
    medirEnvio("usados", { tipo: "suv", pago: "contado" });
    expect(leads()).toHaveLength(1);
    expect(leads()[0]).toMatchObject({
      lead_source: "form",
      form_id: "oferta-usados",
    });
  });

  it("sin la medición aceptada no hay referencia", () => {
    medirEnvio("plan-ahorro", { plan: "no-se", cuota: "hasta-250" });
    expect(eventos()[0].lead_ref).toBeUndefined();
  });

  it("un error no cuenta como contacto y dice por qué falló", () => {
    medirError("0km", 503);
    medirError("0km", 0);
    expect(eventos().map((e) => e.error_type)).toEqual([
      "no_disponible",
      "red",
    ]);
    expect(leads()).toHaveLength(0);
  });
});

describe("itemDeConsulta", () => {
  it("0km y planes mandan lo elegido; 'Todavía no sé' y usados, nada", () => {
    expect(itemDeConsulta("0km", { modelo: "2008" })).toMatchObject({
      item_id: "2008",
    });
    expect(itemDeConsulta("0km", { modelo: "no-se" })).toBeNull();
    expect(itemDeConsulta("plan-ahorro", { plan: "no-se" })).toBeNull();
    expect(itemDeConsulta("usados", { tipo: "suv" })).toBeNull();
  });
});

describe("tipoDeError", () => {
  it("traduce la respuesta del servidor", () => {
    expect(tipoDeError(0)).toBe("red");
    expect(tipoDeError(400)).toBe("validacion");
    expect(tipoDeError(429)).toBe("limite");
    expect(tipoDeError(503)).toBe("no_disponible");
    expect(tipoDeError(500)).toBe("servidor");
  });
});
