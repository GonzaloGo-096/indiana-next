/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { render, fireEvent, cleanup } from "@testing-library/react";
import WhatsAppLink from "../WhatsAppLink";
import { CONSENT_STORAGE_KEY } from "@/lib/analytics/consent";
import { sinCompat } from "@/lib/analytics/__tests__/helpers";

function tocar({ acepta = true, prendido = true } = {}) {
  vi.stubEnv("NEXT_PUBLIC_WHATSAPP_ORIGEN", prendido ? "true" : "");
  window.localStorage.setItem(
    CONSENT_STORAGE_KEY,
    JSON.stringify({ analytics: acepta, ads: acepta, ts: 1 }),
  );
  const { getByText } = render(
    <WhatsAppLink href="https://wa.me/1?text=Hola" componentId="x">
      Contactar
    </WhatsAppLink>,
  );
  const a = getByText("Contactar");
  fireEvent.click(a);
  return { texto: new URL(a.href).searchParams.get("text"), evento: sinCompat()[0] };
}

beforeEach(() => {
  window.dataLayer = [];
  window.sessionStorage.clear();
  window.history.pushState({}, "", "/0km/208?gclid=abc");
  vi.spyOn(console, "debug").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
});

describe("origen en el mensaje de WhatsApp", () => {
  it("prendido: el mensaje lleva el origen y GA4 solo la referencia", () => {
    const { texto, evento } = tocar();
    expect(evento.lead_ref).toMatch(/^[A-HJ-NP-Z2-9]{5}$/);
    expect(texto).toBe(`Hola\n\n(Ref. web G-${evento.lead_ref})`);
  });
  it("apagado: el mensaje es el de siempre", () => {
    const { texto, evento } = tocar({ prendido: false });
    expect(texto).toBe(`Hola\n\n(Ref. web ${evento.lead_ref})`);
  });
  it("sin cookies aceptadas no lleva ni origen ni referencia", () => {
    const { texto, evento } = tocar({ acepta: false });
    expect(texto).toBe("Hola");
    expect(evento.lead_ref).toBeUndefined();
  });
});
