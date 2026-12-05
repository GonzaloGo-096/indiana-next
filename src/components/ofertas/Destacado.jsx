/**
 * Un texto con una parte resaltada: la promesa que tiene que leerse aunque
 * el resto se hojee ("un asesor de Indiana te acompaña personalmente").
 */

/** Parte el texto alrededor del destacado; null si no lo contiene. */
export function partirDestacado(texto, destacado) {
  const i = destacado ? texto.indexOf(destacado) : -1;
  if (i < 0) return null;
  return [texto.slice(0, i), destacado, texto.slice(i + destacado.length)];
}

export default function Destacado({ texto, destacado }) {
  const partes = partirDestacado(texto, destacado);
  if (!partes) return texto;
  const [antes, medio, despues] = partes;
  return (
    <>
      {antes}
      <strong>{medio}</strong>
      {despues}
    </>
  );
}
