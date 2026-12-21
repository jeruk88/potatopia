'use client'

import { motion } from 'motion/react'
import { Droplets, Flame, Leaf, ShieldCheck } from 'lucide-react'
import { WordReveal } from './word-reveal'

const reasons = [
  {
    icon: Leaf,
    title: 'Kentang asli, bukan adonan',
    body: 'Setiap keping berasal dari irisan kentang sungguhan, bukan tepung kentang yang dicetak ulang.',
  },
  {
    icon: Flame,
    title: 'Dipanggang perlahan',
    body: 'Panas oven mengeringkan kentang hingga renyah, tanpa proses deep-frying di minyak panas.',
  },
  {
    icon: Droplets,
    title: 'Terasa lebih ringan',
    body: 'Tanpa rendaman minyak, keripik tidak meninggalkan rasa berminyak berlebih di jari dan lidah.',
  },
  {
    icon: ShieldCheck,
    title: 'Tanpa pewarna buatan',
    body: 'Warna keemasannya datang dari kentang yang dipanggang, bukan dari pewarna tambahan.',
  },
]

const steps = ['Pilih kentang segar', 'Cuci & iris tipis', 'Bumbui secukupnya', 'Panggang perlahan', 'Kemas rapat di tube']

export function WhyBaked() {
  return (
    <section id="kenapa" className="mx-auto max-w-6xl px-5 py-24 md:py-32">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">Kenapa dipanggang?</p>
          <WordReveal
            className="max-w-3xl text-4xl font-bold leading-[1.02] sm:text-5xl md:text-6xl"
            lines={[{ text: 'Renyah yang sama,' }, { text: 'cara yang lebih baik.', accent: true }]}
          />
        </div>
        <p className="max-w-sm leading-relaxed text-muted-foreground">
          Kami tidak menambahkan rahasia aneh. Justru kami mengurangi: mengurangi minyak, mengurangi proses, dan
          membiarkan kentang jadi bintangnya.
        </p>
      </div>

      <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {reasons.map((r, i) => (
          <motion.article
            key={r.title}
            initial={{ opacity: 0, y: 50, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            whileHover={{ y: -10, rotate: i % 2 ? 1.5 : -1.5, boxShadow: '8px 8px 0 0 var(--primary)' }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ type: 'spring', stiffness: 200, damping: 18, delay: i * 0.08 }}
            className="group flex flex-col gap-4 rounded-3xl border-2 border-crust bg-card p-6"
          >
            <span className="flex size-14 items-center justify-center rounded-2xl bg-secondary text-secondary-foreground transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
              <r.icon className="size-6" aria-hidden="true" />
            </span>
            <h3 className="font-display text-2xl font-bold leading-tight">{r.title}</h3>
            <p className="leading-relaxed text-muted-foreground">{r.body}</p>
          </motion.article>
        ))}
      </div>

      <div className="mt-20 rounded-[2rem] bg-primary p-8 text-primary-foreground md:p-12">
        <WordReveal
          as="h3"
          accentClassName="text-secondary"
          className="text-3xl font-bold md:text-4xl"
          lines={[{ text: 'Dari ladang ke tube,' }, { text: 'dalam lima langkah.', accent: true }]}
        />
        <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((s, i) => (
            <motion.li
              key={s}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.05 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="flex flex-col gap-2 rounded-2xl bg-primary-foreground/10 p-5"
            >
              <span className="font-display text-3xl font-bold text-secondary">{i + 1}</span>
              <span className="font-semibold">{s}</span>
            </motion.li>
          ))}
        </ol>
      </div>

      <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
        *Keripik tetap camilan. Nikmati secukupnya sebagai bagian dari pola makan seimbang. Informasi komposisi dan
        alergen tertera pada kemasan.
      </p>
    </section>
  )
}
