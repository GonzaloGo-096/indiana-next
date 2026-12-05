/**
 * Reglas del formulario de las landings: qué es obligatorio en cada variante,
 * cuándo el email pasa a ser obligatorio y qué celulares se aceptan.
 */

import { describe, it, expect } from "vitest";
import { ofertaSchema, celularValido } from "../ofertaSchema";

const COMUNES = { nombre: "Ana Pérez", celular: "381 555 1234", medio: "whatsapp", email: "" };

function errores(variante, datos) {
  const r = ofertaSchema(variante).safeParse(datos);
  return r.success ? [] : r.error.issues.map((i) => i.path.join("."));
}

describe("ofertaSchema", () => {
  it("acepta una consulta completa de cada variante", () => {
    expect(errores("0km", { ...COMUNES, modelo: "208", pago: "financiado" })).toEqual([]);
    expect(errores("plan-ahorro", { ...COMUNES, plan: "easy", cuota: "hasta-250" })).toEqual([]);
    expect(errores("usados", { ...COMUNES, tipo: "suv", pago: "contado" })).toEqual([]);
  });

  it("pide los campos propios de cada variante", () => {
    expect(errores("0km", { ...COMUNES, modelo: "", pago: "" })).toEqual(["modelo", "pago"]);
    expect(errores("plan-ahorro", { ...COMUNES, plan: "", cuota: "" })).toEqual(["plan", "cuota"]);
    expect(errores("usados", { ...COMUNES, tipo: "", pago: "" })).toEqual(["tipo", "pago"]);
  });

  it("no acepta opciones que no están en la lista", () => {
    expect(errores("0km", { ...COMUNES, modelo: "ferrari", pago: "contado" })).toEqual(["modelo"]);
  });

  it("el email es opcional, salvo que elija que lo contacten por mail", () => {
    const base = { ...COMUNES, modelo: "208", pago: "contado" };
    expect(errores("0km", base)).toEqual([]);
    expect(errores("0km", { ...base, medio: "mail" })).toEqual(["email"]);
    expect(errores("0km", { ...base, medio: "mail", email: "ana@mail.com" })).toEqual([]);
  });

  it("un email escrito tiene que ser válido aunque sea opcional", () => {
    expect(errores("0km", { ...COMUNES, modelo: "208", pago: "contado", email: "ana@" })).toEqual([
      "email",
    ]);
  });

  it("si busca un auto puntual del stock, pide cuál", () => {
    const stock = { ...COMUNES, tipo: "stock", pago: "no-se" };
    expect(errores("usados", stock)).toEqual(["autoStock"]);
    expect(errores("usados", { ...stock, autoStock: "Corolla 2021" })).toEqual([]);
  });

  it("usados: el auto que entrega es opcional", () => {
    const base = { ...COMUNES, tipo: "sedan", pago: "usado-mas-diferencia" };
    expect(errores("usados", base)).toEqual([]);
    expect(errores("usados", { ...base, usadoEntrega: "Gol 2015" })).toEqual([]);
  });

  it("pide nombre y celular", () => {
    const sinDatos = { nombre: "", celular: "", modelo: "208", pago: "contado" };
    expect(errores("0km", sinDatos)).toEqual(["nombre", "celular"]);
  });

  it("una variante desconocida es un error de programación", () => {
    expect(() => ofertaSchema("motos")).toThrow();
  });
});

describe("celularValido", () => {
  it.each(["381 555 1234", "(0381) 15 555-1234", "+54 9 381 555 1234", "3815551234"])(
    "acepta %s",
    (n) => expect(celularValido(n)).toBe(true),
  );

  it.each(["", "555 1234", "12345678901234", "hola"])("rechaza %s", (n) =>
    expect(celularValido(n)).toBe(false),
  );
});
