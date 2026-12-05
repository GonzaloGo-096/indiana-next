import { describe, it, expect } from "vitest";
import { respuestasPorPaso } from "../respuestas";

const MODELOS = [{ value: "2008", label: "Peugeot 2008" }];

describe("respuestasPorPaso", () => {
  it("0km: muestra el modelo y la forma de pago con su nombre", () => {
    const r = respuestasPorPaso(
      "0km",
      { modelo: "2008", pago: "financiado" },
      MODELOS
    );
    expect(r[0]).toBe("Peugeot 2008");
    expect(r[1]).toBe("Financiado");
  });

  it("deja vacío lo que todavía no eligió", () => {
    expect(respuestasPorPaso("0km", { modelo: "", pago: "" }, MODELOS)).toEqual(
      ["", ""]
    );
  });

  it("usados: dice si entrega auto y cuál", () => {
    const tipos = [{ value: "sedan", label: "Sedán" }];
    expect(
      respuestasPorPaso("usados", { tipo: "sedan", entregaUsado: false }, tipos)
    ).toEqual(["Sedán", "Sin usado"]);
    expect(
      respuestasPorPaso(
        "usados",
        { tipo: "sedan", entregaUsado: true, usadoEntrega: "Gol 2015" },
        tipos
      )[1]
    ).toBe("Gol 2015");
    expect(
      respuestasPorPaso(
        "usados",
        { tipo: "sedan", entregaUsado: true },
        tipos
      )[1]
    ).toBe("Entrego mi auto");
  });
});
