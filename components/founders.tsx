'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { WordReveal } from './word-reveal'

const founders = [
  {
    name: 'Isnaini Hasanah',
    role: 'Co-Founder · Resep & Produksi',
    quote: 'Aku ingin camilan yang bisa aku kasih ke adik dan orang tuaku tanpa ragu. Dimulai dari bahan yang jelas: kentang asli.',
  },
  {
    name: 'Kisela Setiani',
    role: 'Co-Founder · Brand & Pemasaran',
    quote: 'Sehat itu nggak harus membosankan. Potatopia harus tetap seru, ceria, dan bikin orang senyum di setiap kriuknya.',
  },
]

export function Founders() {
  return (
    <section id="founder" className="bg-crust py-24 text-primary-foreground md:py-32">
      <div className="mx-auto grid max-w-6xl gap-14 px-5 lg:grid-cols-[1fr_1.1fr] lg:items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.8 }}
          className="overflow-hidden rounded-[2rem] border-4 border-secondary"
        >
          <Image
            src="/images/founders-real.jpg"
            alt="Isnaini Hasanah dan Kisela Setiani duduk bersama sambil menikmati tube Potatopia Original"
            width={1600}
            height={868}
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/5] h-auto w-full object-cover object-[50%_45%] sm:aspect-[4/3]"
          />
        </motion.div>

        <div className="flex flex-col gap-8">
          <p className="text-sm font-bold uppercase tracking-widest text-secondary">Di balik Potatopia</p>
          <WordReveal
            accentClassName="text-secondary"
            className="text-4xl font-bold leading-[1.02] sm:text-5xl"
            lines={[{ text: 'Dua sahabat,' }, { text: 'satu misi kriuk.', accent: true }]}
          />
          <p className="text-lg leading-relaxed text-primary-foreground/80">
            Potatopia dibangun oleh dua perempuan muda yang percaya bahwa camilan favorit keluarga Indonesia bisa dibuat
            dengan cara yang lebih baik. Mereka mengurus semuanya sendiri, dari memilih kentang, menguji resep, hingga
            membalas pesan pelanggan satu per satu.
          </p>

          <div className="grid gap-5 sm:grid-cols-2">
            {founders.map((f, i) => (
              <motion.figure
                key={f.name}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -8, rotate: i ? 1.5 : -1.5 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 220, damping: 20, delay: i * 0.1 }}
                className="flex flex-col gap-4 rounded-3xl bg-primary p-6"
              >
                <blockquote className="text-pretty leading-relaxed">{`"${f.quote}"`}</blockquote>
                <figcaption>
                  <p className="font-display text-xl font-bold text-secondary">{f.name}</p>
                  <p className="text-sm text-primary-foreground/75">{f.role}</p>
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
