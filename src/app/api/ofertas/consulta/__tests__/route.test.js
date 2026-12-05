/**
 * Contrato de /api/ofertas/consulta mientras Tecnom no está conectado:
 * - valida en el servidor y responde 400 con los campos que fallaron;
 * - el campo trampa lleno responde 200 sin mandar nada;
 * - sin conexión responde 503 (nunca "ok" a una consulta que no llega);
 * - la simulación de vista previa nunca corre en producción;
 * - más de 5 envíos por minuto desde una IP: 429;
 * - con Tecnom configurado: 200 si la acepta, 503 si la rechaza.
 */

import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { POST } from "../route";
import { reiniciarLimite, MAXIMO_POR_VENTANA } from "../limite";
import { CAMPO_TRAMPA } from "@/components/ofertas/consulta";

const VALIDA = {
  variante: "0km",
  nombre: "Ana",
  celular: "381 555 1234",
  medio: "whatsapp",
  email: "",
  modelo: "208",
  pago: "contado",
  campana: "utm_source=google&gclid=abc",
};

let ip = 0;

function pedir(cuerpo, { mismaIp = false } = {}) {
  if (!mismaIp) ip += 1;
  return POST(
    new Request("http://localhost/api/ofertas/consulta", {
      method: "POST",
      headers: {
        "content-type": "application/json",
        "x-forwarded-for": `10.0.0.${ip}`,
      },
      body: typeof cuerpo === "string" ? cuerpo : JSON.stringify(cuerpo),
    })
  );
}

beforeEach(() => {
  reiniciarLimite();
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
  vi.spyOn(console, "info").mockImplementation(() => {});
  vi.spyOn(console, "log").mockImplementation(() => {});
  delete process.env.OFERTAS_SIMULAR_ENVIO;
  delete process.env.VERCEL_ENV;
  delete process.env.TECNOM_URL;
  delete process.env.TECNOM_USUARIO;
  delete process.env.TECNOM_CLAVE;
});

afterEach(() => {
  vi.restoreAllMocks();
});

describe("POST /api/ofertas/consulta", () => {
  it("sin Tecnom conectado responde 503, no ok", async () => {
    const res = await pedir(VALIDA);
    expect(res.status).toBe(503);
    expect((await res.json()).ok).toBe(false);
  });

  it("valida en el servidor y dice qué campos fallaron", async () => {
    const res = await pedir({ ...VALIDA, celular: "123", modelo: "" });
    expect(res.status).toBe(400);
    expect((await res.json()).campos).toEqual(["celular", "modelo"]);
  });

  it("rechaza una variante desconocida o un cuerpo que no es JSON", async () => {
    expect((await pedir({ ...VALIDA, variante: "motos" })).status).toBe(400);
    expect((await pedir("no es json")).status).toBe(400);
  });

  it("el campo trampa lleno responde ok sin mandar nada", async () => {
    const res = await pedir({ ...VALIDA, [CAMPO_TRAMPA]: "http://spam.test" });
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true });
  });

  it("la simulación responde ok en una vista previa", async () => {
    process.env.OFERTAS_SIMULAR_ENVIO = "true";
    process.env.VERCEL_ENV = "preview";
    const res = await pedir(VALIDA);
    expect(res.status).toBe(200);
    expect(await res.json()).toEqual({ ok: true, simulado: true });
  });

  it("la simulación nunca corre en producción", async () => {
    process.env.OFERTAS_SIMULAR_ENVIO = "true";
    process.env.VERCEL_ENV = "production";
    expect((await pedir(VALIDA)).status).toBe(503);
  });

  it("frena más de 5 envíos por minuto desde la misma IP", async () => {
    for (let i = 0; i < MAXIMO_POR_VENTANA; i++) {
      expect((await pedir(VALIDA, { mismaIp: i > 0 })).status).toBe(503);
    }
    expect((await pedir(VALIDA, { mismaIp: true })).status).toBe(429);
  });

  describe("con Tecnom configurado", () => {
    beforeEach(() => {
      process.env.TECNOM_URL =
        "https://test-x.tecnomcrm.com/api/v1/webconnector/consultas/adf";
      process.env.TECNOM_USUARIO = "web";
      process.env.TECNOM_CLAVE = "secreta";
    });

    it("responde ok cuando Tecnom crea la consulta", async () => {
      const fetcher = vi
        .spyOn(globalThis, "fetch")
        .mockResolvedValue({
          status: 201,
          json: () => Promise.resolve({ id: 1 }),
        });
      const res = await pedir(VALIDA);
      expect(res.status).toBe(200);
      expect(await res.json()).toEqual({ ok: true });
      const cuerpo = JSON.parse(fetcher.mock.calls[0][1].body);
      expect(cuerpo.prospect.provider.name.value).toContain("Form. Leads-0KM");
    });

    it("si Tecnom la rechaza, responde 503 y no ok", async () => {
      vi.spyOn(globalThis, "fetch").mockResolvedValue({
        status: 400,
        json: () => Promise.resolve({ ModelState: { "dto.prospect": ["x"] } }),
      });
      const res = await pedir(VALIDA);
      expect(res.status).toBe(503);
      expect((await res.json()).ok).toBe(false);
    });
  });
});
