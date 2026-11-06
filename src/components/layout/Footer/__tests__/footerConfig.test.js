import { describe, expect, it } from "vitest";
import { contactoModules } from "../footerConfig";

const telefonos = contactoModules
  .flatMap((m) => (m.sedes ? m.sedes.flatMap((s) => s.items) : m.items))
  .filter((item) => item.icon === "phone");

describe("teléfonos del footer", () => {
  it("hay un teléfono por cada sede y sección", () => {
    expect(telefonos.map((t) => t.href)).toEqual([
      "tel:+543814212000",
      "tel:+543814212000",
      "tel:+543812313107",
      "tel:+543814347700",
    ]);
  });

  it("el link no lleva el 0 de la característica después del +54", () => {
    for (const t of telefonos) {
      expect(t.href).toMatch(/^tel:\+54[1-9]\d+$/);
    }
  });

  it("el texto visible sigue igual", () => {
    expect(telefonos.map((t) => t.text)).toContain("(0381) 434-7700");
  });
});
