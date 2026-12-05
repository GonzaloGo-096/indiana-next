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

  it("usados: el tipo y la forma de compra, como en 0km", () => {
    const tipos = [{ value: "sedan", label: "Sedán" }];
    expect(
      respuestasPorPaso("usados", { tipo: "sedan", pago: "contado" }, tipos)
    ).toEqual(["Sedán", "Contado"]);
  });

  it("usados desde una tarjeta: muestra el auto puntual del stock", () => {
    const tipos = [{ value: "stock", label: "Un auto del stock" }];
    expect(
      respuestasPorPaso(
        "usados",
        { tipo: "stock", autoStock: "Ford Fiesta 2018", pago: "" },
        tipos
      )[0]
    ).toBe("Ford Fiesta 2018");
  });
});
