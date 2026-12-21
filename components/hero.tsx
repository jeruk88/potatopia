'use client'

import Image from 'next/image'
import { motion } from 'motion/react'
import { ArrowDownRight, Flame, Leaf, Wheat } from 'lucide-react'
import { WordReveal } from './word-reveal'

const facts = [
  { icon: Leaf, label: '100% kentang asli' },
  { icon: Flame, label: 'Dipanggang, bukan digoreng' },
  { icon: Wheat, label: 'Tipis & renyah' },
]

export function Hero() {
  return (
    <section id="beranda" className="relative overflow-hidden bg-primary pb-16 pt-32 text-primary-foreground md:pb-24 md:pt-40">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 lg:grid-cols-[1.05fr_1fr]">
        <div className="flex flex-col gap-7">
          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="w-fit rounded-full bg-secondary px-4 py-1.5 text-xs font-bold uppercase tracking-widest text-secondary-foreground"
          >
            Baked, not fried
          </motion.p>

          <WordReveal
            as="h1"
            scrub={false}
            accentClassName="text-secondary"
            className="text-5xl font-bold leading-[0.95] sm:text-6xl lg:text-7xl"
            lines={[{ text: 'Kriuknya jujur,' }, { text: 'dipanggang' }, { text: 'bukan digoreng.', accent: true }]}
          />

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="max-w-md text-lg leading-relaxed text-primary-foreground/85"
          >
            Potatopia adalah keripik dari kentang asli yang diiris tipis lalu dipanggang perlahan. Tanpa rendaman minyak
            panas, renyahnya tetap nagih.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.65 }}
            className="flex flex-wrap items-center gap-4"
          >
            <motion.a
              href="#pesan"
              whileHover={{ scale: 1.05, rotate: -1.5 }}
              whileTap={{ scale: 0.96 }}
              className="inline-flex items-center gap-2 rounded-full bg-secondary px-7 py-4 font-display text-lg font-bold text-secondary-foreground shadow-[0_6px_0_0_var(--crust)]"
            >
              Pesan via WhatsApp
              <ArrowDownRight className="size-5" aria-hidden="true" />
            </motion.a>
            <a href="#cerita" className="font-semibold underline decoration-secondary decoration-2 underline-offset-4">
              Baca cerita kami
            </a>
          </motion.div>

          <ul className="flex flex-wrap gap-x-6 gap-y-3 pt-2">
            {facts.map((f, i) => (
              <motion.li
                key={f.label}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-2 text-sm font-semibold"
              >
                <f.icon className="size-4 text-secondary" aria-hidden="true" />
                {f.label}
              </motion.li>
            ))}
          </ul>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.9, rotate: 6 }}
          animate={{ opacity: 1, scale: 1, rotate: 2 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
          whileHover={{ rotate: 0, scale: 1.02 }}
          className="relative"
        >
          <div className="overflow-hidden rounded-[2rem] border-4 border-secondary shadow-2xl">
            <Image
              src="/images/potatopia-product.jpg"
              alt="Kemasan tube merah Potatopia Original dengan maskot kentang chef dan keripik kentang yang melayang"
              width={1280}
              height={853}
              priority
              className="h-auto w-full"
            />
          </div>
          <motion.div
            animate={{ y: [0, -8, 0] }}
            transition={{ repeat: Number.POSITIVE_INFINITY, duration: 3.2, ease: 'easeInOut' }}
            className="absolute -bottom-6 -left-4 rounded-2xl bg-card px-5 py-3 text-card-foreground shadow-xl md:-left-8"
          >
            <p className="font-display text-xl font-bold leading-tight">Netto 110 g</p>
            <p className="text-xs font-semibold text-muted-foreground">Original &amp; BBQ</p>
          </motion.div>
        </motion.div>
      </div>
    </section>
  )
}
