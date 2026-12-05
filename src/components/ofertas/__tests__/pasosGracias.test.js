/**
 * La página de gracias habla de lo que la persona pidió: en usados y planes
 * no se ofrece un 408 ni un test drive (pasaba hasta el 5-dic-2026).
 */
import { describe, it, expect } from "vitest";
import { VARIANTE_SLUGS, getVariante, pasosGracias } from "../variantes";

describe("pasosGracias", () => {
  it("cada landing tiene sus tres pasos con chat y cierre propios", () => {
    for (const slug of VARIANTE_SLUGS) {
      const pasos = pasosGracias(getVariante(slug));
      expect(pasos.map((p) => p.titulo)).toEqual([
        "Revisamos",
        "Te contactamos",
        "Coordinamos",
      ]);
      expect(pasos[1].chat).toBeTruthy();
      expect(pasos[2].texto).toBeTruthy();
      expect(pasos[2].cita).toBeTruthy();
    }
  });

  it("solo 0km ofrece test drive, y ninguna nombra un modelo puntual", () => {
    for (const slug of VARIANTE_SLUGS) {
      const texto = JSON.stringify(pasosGracias(getVariante(slug)));
      expect(texto).not.toMatch(/\b(208|2008|3008|408|5008)\b/);
      expect(/test drive/i.test(texto)).toBe(slug === "0km");
    }
  });
});
