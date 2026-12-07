// Gallery "A pousada" (src/sections/Pousada.tsx).
// Only real photos of the property: no video and no AI-generated images for rooms or facilities.
// To replace a placeholder: put the photo name (from public/media/img/manifest.json) in "foto"
// and set "provisorio: false". Captions written by the agent still need Ives's review.

export type PousadaItem = {
  foto: string | null // name in manifest.json; null = placeholder
  legenda: string
  alt: string // describes the real photo; for placeholders, what should be there
  provisorio: boolean
}

export const pousadaItems: PousadaItem[] = [
  {
    foto: 'imagem-muito-alto-mostrando-casa-lago-barcos-vegetacao-pantaneira',
    legenda: 'Entre as águas da baía e as matas virgens se encontra o nosso recanto.',
    alt: 'Vista aérea da pousada, cercada de mata pantaneira, com barcos na água em frente',
    provisorio: false,
  },
  {
    foto: 'pousada-externa-ampliada-horizontal',
    legenda: 'O céu azul refletido nas margens da baía.',
    alt: 'A pousada ao fundo de um gramado, vista da água, com um píer de madeira',
    provisorio: false,
  },
  {
    foto: 'pousada-externa-horizontal',
    legenda: 'Dois andares, varanda no alto e muito verde em volta.',
    alt: 'Fachada da pousada de dois andares com telhado de telhas e varanda no andar de cima',
    provisorio: false,
  },
  {
    // photo from 2020: the timestamp/GPS strip at the top was cropped off
    foto: 'quarto',
    legenda: 'Quarto com cama de casal e de solteiro.',
    alt: 'Quarto com cama de casal, cama de solteiro, janela e ar-condicionado na parede',
    provisorio: false,
  },
  {
    foto: 'peixe-assado',
    legenda: 'Café, almoço e janta inclusos na diária.',
    alt: 'Peixe inteiro assado sobre papel-alumínio, com uma travessa de salada ao lado',
    provisorio: false,
  },
  {
    // photo from 2020: the timestamp/GPS strip at the top was cropped off
    foto: 'sala-de-estar',
    legenda: 'Sala de estar com TV e cozinha integrada.',
    alt: 'Sala ampla com sofás de madeira, TV na parede e balcão da cozinha ao fundo',
    provisorio: false,
  },
]
