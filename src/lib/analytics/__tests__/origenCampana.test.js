/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, beforeEach, afterEach, vi } from "vitest";
import { codigoDeOrigen, refConOrigen } from "../origenCampana";
import { rememberEntryCampaign, CAMPANA_VENCE_MS } from "../campanaEntrada";

const B = "https://indiana.com.ar/0km/208";
const CANALES = {
  google: { general: "G", campanas: { "208_diciembre": "G4" } },
  meta: { general: "M", campanas: { "208_diciembre": "M2" } },
};
const codigo = (q) => codigoDeOrigen(B + q, CANALES);

beforeEach(() => window.sessionStorage.clear());
afterEach(() => {
  vi.unstubAllEnvs();
  vi.useRealTimers();
});

describe("codigoDeOrigen", () => {
  it.each([
    ["?gclid=x", "G"],
    ["?gbraid=x", "G"],
    ["?wbraid=x", "G"],
    ["?utm_source=google&utm_medium=cpc", "G"],
    ["?gclid=x&utm_campaign=208_diciembre", "G4"],
    ["?gclid=x&utm_campaign=208_DICIEMBRE", "G4"],
    ["?gclid=x&utm_campaign=desconocida", "G"],
    ["?gclid=x&utm_campaign=constructor", "G"],
    ["?utm_source=facebook&utm_medium=paid_social&utm_campaign=208_diciembre", "M2"],
    ["?utm_source=ig&utm_medium=paid_social", "M"],
    ["?utm_source=facebook&utm_medium=social", null],
    ["?utm_source=google&utm_medium=organic", null],
    ["?utm_campaign=208_diciembre", null],
    ["?gclid=", null],
    ["", null],
  ])("%s → %s", (q, esperado) => expect(codigo(q)).toBe(esperado));

  it("recuerda la campaña de entrada, y la olvida al vencer", () => {
    vi.useFakeTimers();
    window.history.pushState({}, "", "/?gclid=x&utm_campaign=208_diciembre");
    rememberEntryCampaign();
    expect(codigo("")).toBe("G4");
    vi.advanceTimersByTime(CAMPANA_VENCE_MS + 1);
    expect(codigo("")).toBe(null);
  });

  it("una dirección ilegible no rompe", () => expect(codigoDeOrigen("no-es-url")).toBe(null));
});

describe("refConOrigen", () => {
  it("apagado: la referencia sale igual que hoy", () => {
    vi.stubEnv("NEXT_PUBLIC_WHATSAPP_ORIGEN", "");
    expect(refConOrigen("E3HDT", `${B}?gclid=x`)).toBe("E3HDT");
  });
  it("prendido: suma el origen solo si vino de un anuncio", () => {
    vi.stubEnv("NEXT_PUBLIC_WHATSAPP_ORIGEN", "true");
    expect(refConOrigen("E3HDT", `${B}?gclid=x`)).toBe("G-E3HDT");
    expect(refConOrigen("E3HDT", B)).toBe("E3HDT");
  });
});
