export const WHATSAPP_NUMBER = '6285860510730'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export type Package = {
  id: string
  name: string
  tubes: number
  tagline: string
  description: string
  badge?: string
}

export const packages: Package[] = [
  {
    id: 'single',
    name: 'Satu Tube',
    tubes: 1,
    tagline: 'Buat kamu sendiri',
    description: 'Teman kerja, kuliah, atau perjalanan. Satu tube Original yang pas digenggam.',
  },
  {
    id: 'duo',
    name: 'Paket Berdua',
    tubes: 2,
    tagline: 'Satu buat kamu, satu buat dia',
    description: 'Karena camilan enak itu lebih seru kalau dibagi. Cocok buat nonton bareng.',
    badge: 'Favorit',
  },
  {
    id: 'gathering',
    name: 'Paket Kumpul',
    tubes: 5,
    tagline: 'Buat rame-rame',
    description: 'Arisan, kumpul keluarga, hampers, sampai suguhan acara kantor.',
  },
]
