'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { WordReveal } from './word-reveal'

const chapters = [
  {
    kicker: 'Bab 1 — Sebuah pertanyaan',
    title: 'Kenapa camilan enak harus selalu digoreng?',
    body: 'Semua berawal dari kebiasaan kecil: ngemil keripik sambil mengerjakan tugas, lalu merasa jari dan perut sama-sama "berat". Isnaini dan Kisela mulai bertanya, bisakah keripik kentang tetap renyah tanpa harus berenang di minyak panas?',
    image: '/images/story-potatoes.png',
    alt: 'Kentang segar hasil panen dalam keranjang bambu di atas meja kayu',
  },
  {
    kicker: 'Bab 2 — Puluhan loyang percobaan',
    title: 'Dari dapur rumah, satu loyang demi satu loyang.',
    body: 'Ada irisan yang terlalu tebal, ada yang gosong, ada yang lembek. Mereka mencatat ketebalan irisan, suhu, dan waktu panggang sampai menemukan titik pas: kentang asli, diiris setipis mungkin, lalu dipanggang perlahan hingga kering dan kriuk.',
    image: '/images/story-baking.png',
    alt: 'Irisan kentang tipis berwarna keemasan di atas loyang yang baru keluar dari oven',
  },
  {
    kicker: 'Bab 3 — Lahirlah Potatopia',
    title: 'Sebuah tempat di mana ngemil terasa lebih ringan.',
    body: 'Nama Potatopia lahir dari mimpi sederhana: "utopia" untuk para pecinta kentang. Camilan yang bisa dinikmati tanpa rasa bersalah berlebihan, cukup dari kentang asli, sedikit bumbu, dan panas oven yang sabar.',
    image: '/images/snack-moment.png',
    alt: 'Keripik kentang Potatopia tumpah dari tube merah di atas permukaan kuning',
  },
]

export function Story() {
  return (
    <section id="cerita" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <p className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">Cerita kami</p>
      <WordReveal
        className="max-w-4xl text-4xl font-bold leading-[1.02] sm:text-5xl md:text-6xl"
        lines={[{ text: 'Berawal dari dapur kecil' }, { text: 'dan satu oven yang sabar.', accent: true }]}
      />

      <ol className="mt-20 flex flex-col gap-24 md:gap-32">
        {chapters.map((c, i) => (
          <li key={c.kicker} className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
            <motion.div
              initial={{ opacity: 0, y: 60, rotate: i % 2 ? 3 : -3 }}
              whileInView={{ opacity: 1, y: 0, rotate: i % 2 ? 1.5 : -1.5 }}
              whileHover={{ rotate: 0, scale: 1.02 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
              className={i % 2 ? 'md:order-2' : ''}
            >
              <div className="overflow-hidden rounded-[2rem] border-4 border-crust bg-muted shadow-[10px_10px_0_0_var(--primary)]">
                <Image src={c.image} alt={c.alt} width={1024} height={1024} className="aspect-[4/3] h-auto w-full object-cover" />
              </div>
            </motion.div>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.7, delay: 0.15 }}
              className="flex flex-col gap-4"
            >
              <p className="text-sm font-bold uppercase tracking-widest text-primary">{c.kicker}</p>
              <WordReveal as="h3" className="text-3xl font-bold leading-tight md:text-4xl" lines={[{ text: c.title }]} />
              <p className="text-pretty text-lg leading-relaxed text-muted-foreground">{c.body}</p>
            </motion.div>
          </li>
        ))}
      </ol>
    </section>
  )
}
