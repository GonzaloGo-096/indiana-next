/**
 * Cómo se arma y se manda una consulta a Tecnom. Nunca llama al Tecnom real:
 * el envío recibe un `fetcher` falso.
 */

import { describe, it, expect, vi } from "vitest";
import {
  adfDeConsulta,
  enviarATecnom,
  mensajeSinDatos,
  tecnomConfigurado,
} from "../tecnom";

const COMUNES = {
  nombre: "Ana",
  celular: "381 555-1234",
  medio: "whatsapp",
  email: "",
};
const AHORA = new Date("2026-12-05T15:00:00Z");

const ENV = {
  TECNOM_URL:
    "https://test-concesionario.tecnomcrm.com/api/v1/webconnector/consultas/adf",
  TECNOM_USUARIO: "web",
  TECNOM_CLAVE: "secreta",
};

function respuestaFalsa(status, cuerpo) {
  return vi
    .fn()
    .mockResolvedValue({ status, json: () => Promise.resolve(cuerpo) });
}

describe("adfDeConsulta", () => {
  it("0km: el origen que buscan las reglas del CRM, el modelo y el comentario", () => {
    const adf = adfDeConsulta({
      variante: "0km",
      datos: { ...COMUNES, modelo: "2008", pago: "financiado" },
      campana: "utm_source=google&utm_campaign=verano&gclid=abc",
      ahora: AHORA,
    });
    const p = adf.prospect;
    expect(p.requestdate).toBe("2026-12-05T15:00:00.000Z");
    expect(p.provider.name.value).toContain("Form. Leads-0KM");
    expect(p.provider.service).toBe("verano");
    expect(p.vehicles).toEqual([
      expect.objectContaining({
        make: "Peugeot",
        model: "2008",
        status: "new",
      }),
    ]);
    expect(p.customer.contacts[0].phones[0]).toEqual({
      type: "cellphone",
      value: "3815551234",
    });
    expect(p.customer.contacts[0].emails).toBeUndefined();
    expect(p.customer.comments).toContain("Forma de compra: Financiado");
    expect(p.customer.comments).toContain(
      "Prefiere que lo contacten por: WhatsApp"
    );
    expect(p.customer.comments).toContain("gclid=abc");
  });

  it("sin campaña, el servicio dice de qué landing vino", () => {
    const adf = adfDeConsulta({
      variante: "plan-ahorro",
      datos: {
        ...COMUNES,
        plan: "no-se",
        cuota: "hasta-250",
        email: "ana@mail.com",
      },
      ahora: AHORA,
    });
    expect(adf.prospect.provider.name.value).toContain("Form. Leads-Planes");
    expect(adf.prospect.provider.service).toBe("Landing Plan de ahorro");
    // "Todavía no sé" no es un vehículo
    expect(adf.prospect.vehicles).toEqual([]);
    expect(adf.prospect.customer.contacts[0].emails).toEqual([
      { value: "ana@mail.com" },
    ]);
    expect(adf.prospect.customer.comments).not.toContain("Campaña");
  });

  it("usados: el tipo o el auto del stock, y el auto que entrega", () => {
    const tipo = adfDeConsulta({
      variante: "usados",
      datos: {
        ...COMUNES,
        tipo: "suv",
        pago: "usado-mas-diferencia",
        usadoEntrega: "Gol 2015",
      },
      ahora: AHORA,
    });
    expect(tipo.prospect.provider.name.value).toContain("Form. Leads-Usados");
    expect(tipo.prospect.customer.comments).toContain("Busca: SUV / crossover");
    expect(tipo.prospect.customer.comments).toContain(
      "Auto que entrega: Gol 2015"
    );

    const stock = adfDeConsulta({
      variante: "usados",
      datos: {
        ...COMUNES,
        tipo: "stock",
        autoStock: "Ford Fiesta 2018",
        pago: "contado",
      },
      ahora: AHORA,
    });
    expect(stock.prospect.customer.comments).toContain(
      "Busca: Ford Fiesta 2018"
    );
    expect(stock.prospect.customer.comments).not.toContain("Auto que entrega");
  });
});

describe("referencia web", () => {
  const base = {
    variante: "0km",
    datos: { ...COMUNES, modelo: "208", pago: "contado" },
    ahora: AHORA,
  };

  it("va en el comentario para cruzar la consulta con GA4", () => {
    const adf = adfDeConsulta({ ...base, referencia: "K7Q2M" });
    expect(adf.prospect.customer.comments).toContain("Ref. web: K7Q2M");
  });

  it("si no tiene la forma del código, no se manda", () => {
    for (const referencia of [
      "",
      "k7q2m",
      "K7Q2",
      "<b>X</b>",
      "OOOOO",
      12345,
    ]) {
      expect(
        adfDeConsulta({ ...base, referencia }).prospect.customer.comments
      ).not.toContain("Ref. web");
    }
  });
});

describe("enviarATecnom", () => {
  it("manda con Basic Auth a la URL configurada y devuelve el id", async () => {
    const fetcher = respuestaFalsa(201, { id: 388592 });
    const r = await enviarATecnom({ prospect: {} }, { env: ENV, fetcher });
    expect(r).toEqual({ ok: true, id: 388592 });
    const [url, opciones] = fetcher.mock.calls[0];
    expect(url).toBe(ENV.TECNOM_URL);
    expect(opciones.headers.authorization).toBe(
      `Basic ${Buffer.from("web:secreta").toString("base64")}`
    );
  });

  it("un rechazo dice qué campo falló, sin datos de la persona", async () => {
    const fetcher = respuestaFalsa(400, {
      Message: "Ha ocurrido un error al validar la consulta",
      ModelState: {
        "dto.prospect.customer": ["El email ana@mail.com no es válido"],
      },
    });
    const r = await enviarATecnom({ prospect: {} }, { env: ENV, fetcher });
    expect(r.ok).toBe(false);
    expect(r.motivo).toBe("Tecnom respondió 400 (dto.prospect.customer)");
    expect(r.motivo).not.toContain("ana@");
    expect(r.mensaje).toBe("Ha ocurrido un error al validar la consulta");
  });

  it("lee también el formato problem+json que usa el servidor real", async () => {
    const fetcher = respuestaFalsa(400, {
      title: "One or more validation errors occurred.",
      status: 400,
      errors: { "prospect.vehicles[0].model": ["El modelo no existe"] },
    });
    const r = await enviarATecnom({ prospect: {} }, { env: ENV, fetcher });
    expect(r.motivo).toBe("Tecnom respondió 400 (prospect.vehicles[0].model)");
    expect(r.mensaje).toBe("One or more validation errors occurred.");
  });

  it("si Tecnom no contesta, falla sin romper", async () => {
    const fetcher = vi
      .fn()
      .mockRejectedValue(
        Object.assign(new Error("x"), { name: "TimeoutError" })
      );
    const r = await enviarATecnom({ prospect: {} }, { env: ENV, fetcher });
    expect(r).toEqual({
      ok: false,
      motivo: "sin respuesta de Tecnom (TimeoutError)",
    });
  });
});

describe("mensajeSinDatos", () => {
  it("tapa mails y números largos, y corta el largo", () => {
    expect(
      mensajeSinDatos("El contacto ana@mail.com con 3815551234 ya existe")
    ).toBe("El contacto [mail] con [número] ya existe");
    expect(mensajeSinDatos("x".repeat(300))).toHaveLength(160);
  });

  it("sin mensaje devuelve vacío", () => {
    expect(mensajeSinDatos(undefined)).toBe("");
    expect(mensajeSinDatos(null)).toBe("");
  });
});

describe("tecnomConfigurado", () => {
  it("hacen falta las tres variables", () => {
    expect(tecnomConfigurado(ENV)).toBe(true);
    expect(tecnomConfigurado({ ...ENV, TECNOM_CLAVE: "" })).toBe(false);
    expect(tecnomConfigurado({})).toBe(false);
  });
});
