export const WHATSAPP_NUMBER = '6285860510730'

export function whatsappLink(message: string) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
}

export type Flavor = {
  id: string
  name: string
  tagline: string
  description: string
  notes: string[]
  image: string
  alt: string
}

export const flavors: Flavor[] = [
  {
    id: 'original',
    name: 'Original',
    tagline: 'Gurih asin yang jujur',
    description:
      'Rasa kentang asli yang dipanggang perlahan, cukup dengan sejumput garam. Sederhana, ringan, dan bikin tangan terus balik ke tube.',
    notes: ['Gurih asin ringan', 'Rasa kentang paling terasa', 'Cocok untuk semua umur'],
    image: '/images/flavor-original.png',
    alt: 'Tube merah Potatopia rasa Original dengan keripik kentang panggang di sekelilingnya',
  },
  {
    id: 'bbq',
    name: 'BBQ',
    tagline: 'Smoky, manis, sedikit nendang',
    description:
      'Bumbu barbekyu berasap dengan sentuhan paprika dan manis gurih yang meresap di setiap keping. Teman paling pas buat nonton dan nongkrong.',
    notes: ['Smoky & sedikit manis', 'Taburan paprika', 'Favorit buat nongkrong'],
    image: '/images/flavor-bbq.png',
    alt: 'Tube cokelat marun Potatopia rasa BBQ dengan keripik bertabur bumbu barbekyu',
  },
]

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
    description: 'Teman kerja, kuliah, atau perjalanan. Satu tube Original atau BBQ yang pas digenggam.',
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
