// Fishing trophies strip (src/sections/Trophies.tsx).
// LGPD: an identifiable person only goes on the site with image and name authorization ("autorizado").
// Species and weight are checked by the owner before a real item goes live.

export type Trophy = {
  foto: string | null // name in public/media/img/manifest.json; null = placeholder
  especie: string
  pesoKg: number | null
  ano: number | null
  pescador: string // name or nickname, only with authorization
  autorizado: boolean // image + name authorization; a photo is never shown without it
  legenda: string // for examples: "Exemplo: …"
  provisorio: boolean
}

// Real photos sent by the owner (2026-12-06); Ives confirmed everyone in them authorized their image.
// Weight, year and name stay empty until the owner confirms them.
// The photo only shows after "autorizado: true" (image authorization from everyone who appears in it).
const real = (foto: string, especie: string, autorizado = false): Trophy => ({
  foto,
  especie,
  pesoKg: null,
  ano: null,
  pescador: '',
  autorizado,
  legenda: '',
  provisorio: false,
})

export const trophies: Trophy[] = [
  real('trofeu-pintado', 'Pintado', true), // a second person appears in the background
  real('trofeu-dourado', 'Dourado', true),
  real('trofeu-pacu', 'Pacu', true),
  real('trofeu-barbado', 'Barbado', true),
  real('trofeu-piau', 'Piau', true),
  real('trofeu-piraputanga', 'Piraputanga', true),
]

