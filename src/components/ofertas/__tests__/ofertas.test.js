/**
 * Piezas chicas de las landings: la campaña que viaja con la consulta, el
 * mensaje de la página de gracias y el sello de origen para Tecnom.
 */

import { describe, it, expect } from "vitest";
import { campanaDe } from "../campana";
import { mensajePorMedio } from "../GraciasMensaje";
import { VARIANTES, getVariante } from "../variantes";
import { MODELOS_0KM, PLANES } from "../opciones";
import { partirDestacado } from "../Destacado";

describe("campanaDe", () => {
  it("guarda solo utm y códigos de clic de Google", () => {
    expect(
      campanaDe(
        "?utm_source=google&utm_campaign=208&gclid=abc&email=ana@mail.com&x=1"
      )
    ).toBe("utm_source=google&utm_campaign=208&gclid=abc");
  });

  it("sin campaña devuelve vacío", () => {
    expect(campanaDe("")).toBe("");
    expect(campanaDe("?utm_source=")).toBe("");
  });

  it("corta un texto demasiado largo", () => {
    expect(campanaDe(`?utm_term=${"a".repeat(2000)}`).length).toBe(500);
  });
});

describe("mensajePorMedio", () => {
  const datos = {
    nombre: "Ana",
    celular: "381 555 1234",
    email: "ana@mail.com",
  };

  it("dice por dónde lo van a contactar", () => {
    expect(mensajePorMedio({ ...datos, medio: "whatsapp" })).toContain(
      "por WhatsApp al 381 555 1234"
    );
    expect(mensajePorMedio({ ...datos, medio: "llamada" })).toContain(
      "te llama al 381 555 1234"
    );
    expect(mensajePorMedio({ ...datos, medio: "mail" })).toContain(
      "te escribe a ana@mail.com"
    );
  });

  it("sin datos (recarga o entrada directa) da el mensaje general", () => {
    expect(mensajePorMedio(null)).toBe(
      "Un asesor se va a contactar con vos a la brevedad."
    );
  });
});

describe("variantes", () => {
  it("cada sello de origen contiene lo que buscan las reglas de Tecnom", () => {
    expect(VARIANTES["0km"].origenTecnom).toContain("Form. Leads-0KM");
    expect(VARIANTES["plan-ahorro"].origenTecnom).toContain(
      "Form. Leads-Planes"
    );
    expect(VARIANTES.usados.origenTecnom).toContain("Form. Leads-Usados");
  });

  it("una dirección que no es variante no existe", () => {
    expect(getVariante("toString")).toBeNull();
    expect(getVariante("motos")).toBeNull();
  });

  it("las listas salen de los datos de la web y terminan en 'Todavía no sé'", () => {
    expect(MODELOS_0KM.map((m) => m.value)).toContain("208");
    expect(PLANES.map((p) => p.value)).toContain("easy");
    expect(MODELOS_0KM.at(-1).label).toBe("Todavía no sé");
  });
});

describe("pasos del formulario", () => {
  it("cada dato del esquema se pide en algún paso (nada se pierde al partirlo)", async () => {
    const { PASOS } = await import("../pasos");
    const { ofertaSchema, VARIANTES_CON_FORMULARIO } =
      await import("@/schemas/ofertaSchema");
    for (const variante of VARIANTES_CON_FORMULARIO) {
      const pedidos = PASOS[variante].flatMap((p) => p.campos);
      const esquema = Object.keys(
        ofertaSchema(variante).shape ?? ofertaSchema(variante)._def.schema.shape
      );
      expect(new Set(pedidos)).toEqual(new Set(esquema));
    }
  });

  it("sabe a qué paso volver si falla un dato al enviar", async () => {
    const { pasoDeCampo } = await import("../pasos");
    expect(pasoDeCampo("0km", "modelo")).toBe(0);
    expect(pasoDeCampo("plan-ahorro", "cuota")).toBe(1);
    expect(pasoDeCampo("usados", "celular")).toBe(2);
  });
});

describe("partirDestacado", () => {
  it("separa el texto alrededor de la parte resaltada", () => {
    expect(
      partirDestacado("Elegís y un asesor te acompaña.", "un asesor")
    ).toEqual(["Elegís y ", "un asesor", " te acompaña."]);
  });

  it("devuelve null si no hay destacado o no está en el texto", () => {
    expect(partirDestacado("Hola", undefined)).toBeNull();
    expect(partirDestacado("Hola", "chau")).toBeNull();
  });

  it("el destacado de 0km está en su bajada", () => {
    const v = getVariante("0km");
    expect(partirDestacado(v.bajada, v.destacado)).not.toBeNull();
  });
});
