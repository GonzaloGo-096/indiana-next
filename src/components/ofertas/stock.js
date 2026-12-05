/**
 * Autos del stock para la landing de usados: los usan la portada (fotos
 * reales del predio) y las tarjetas. `cache` hace que la página pida el stock
 * una sola vez aunque lo usen las dos partes.
 *
 * Si el backend falla devuelve [], y la landing sigue funcionando: el
 * formulario no depende del stock.
 */

import { cache } from "react";
import { unstable_rethrow } from "next/navigation";
import { vehiclesService } from "@/lib/services/vehiclesApi.server";
import { mapVehiclesPage } from "@/lib/mappers/vehicleMapper";
import { sinVendidos } from "@/utils/vehicleEstado";
import { createLogger } from "@/lib/logger";

const log = createLogger("ofertas:stock");
export const USADOS_EN_LANDING = 6;

export const stockParaLanding = cache(async () => {
  try {
    const data = await vehiclesService.getVehicles({
      limit: USADOS_EN_LANDING * 2,
      cursor: 1,
    });
    return sinVendidos(mapVehiclesPage(data, 1).vehicles || [])
      .filter((a) => a.fotoPrincipal)
      .slice(0, USADOS_EN_LANDING);
  } catch (error) {
    unstable_rethrow(error);
    log.error(
      "No se pudo traer el stock para la landing de usados:",
      error?.message || error
    );
    return [];
  }
});
