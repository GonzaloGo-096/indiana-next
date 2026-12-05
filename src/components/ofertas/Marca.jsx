import Image from "next/image";
import s from "./Marca.module.css";

// Recortado del logo del menú (indiana-final.webp): el original trae tanto
// aire transparente que la marca se veía chica a cualquier alto.
const LOGO_INDIANA = "/assets/logos/logos-indiana/indiana-recortado.webp";
const ESCUDO_PEUGEOT = "/assets/logos/logos-peugeot/Peugeot_logo_PNG8.webp";

/**
 * Firma de las landings: logo de Indiana y escudo Peugeot de concesionario
 * oficial. `claro` es para fondos claros (el logo, blanco, se pinta de negro).
 */
export default function Marca({ claro = false }) {
  return (
    <div className={`${s.marca} ${claro ? s.claro : ""}`}>
      <Image
        src={LOGO_INDIANA}
        alt="Indiana"
        width={729}
        height={155}
        className={s.indiana}
        unoptimized
        loading="eager"
      />
      <span className={s.divisor} aria-hidden="true" />
      <span className={s.oficial}>
        <Image
          src={ESCUDO_PEUGEOT}
          alt="Peugeot"
          width={146}
          height={160}
          className={s.escudo}
          unoptimized
          loading="eager"
        />
        <span className={s.oficialTexto}>
          Concesionario oficial
          <br />
          en Tucumán
        </span>
      </span>
    </div>
  );
}
