'use client'

import { useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Plus } from 'lucide-react'
import { WordReveal } from './word-reveal'

const faqs = [
  {
    q: 'Apa bedanya Potatopia dengan keripik kentang biasa?',
    a: 'Keripik kentang pada umumnya digoreng dalam minyak panas. Potatopia dibuat dari irisan kentang asli yang dipanggang di oven sampai kering dan renyah, jadi tidak melalui proses deep-frying.',
  },
  {
    q: 'Apakah benar-benar dari kentang asli?',
    a: 'Ya. Setiap keping adalah irisan kentang sungguhan, bukan adonan tepung kentang yang dicetak.',
  },
  {
    q: 'Bagaimana cara memesan?',
    a: 'Pilih paket di bagian Pesan, isi nama dan alamat, lalu tekan tombol "Kirim pesanan ke WhatsApp". Pesanmu akan terisi otomatis, tinggal kirim ke admin kami untuk konfirmasi harga, ongkir, dan pembayaran.',
  },
  {
    q: 'Apakah bisa untuk hampers atau acara?',
    a: 'Bisa banget. Pilih Paket Kumpul atau tulis kebutuhanmu di kolom catatan, admin akan bantu menyesuaikan jumlah dan kemasannya.',
  },
  {
    q: 'Berapa lama keripik bisa disimpan?',
    a: 'Simpan di tempat kering dan sejuk, tutup rapat tube setelah dibuka agar tetap renyah. Tanggal kedaluwarsa tertera pada kemasan.',
  },
  {
    q: 'Apakah cocok untuk semua orang?',
    a: 'Kebutuhan makan tiap orang berbeda. Jika kamu memiliki alergi atau kondisi khusus, cek informasi komposisi pada kemasan atau tanyakan langsung ke admin kami.',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-12 px-5 py-24 md:py-32 lg:grid-cols-[1fr_1.4fr]">
      <div>
        <p className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">FAQ</p>
        <WordReveal
          className="text-4xl font-bold leading-[1.02] sm:text-5xl"
          lines={[{ text: 'Masih penasaran?' }, { text: 'Kami jawab.', accent: true }]}
        />
      </div>
      <ul className="flex flex-col gap-3">
        {faqs.map((f, i) => {
          const isOpen = open === i
          return (
            <motion.li
              key={f.q}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.05 }}
              className="overflow-hidden rounded-3xl border-2 border-crust bg-card"
            >
              <h3>
                <button
                  type="button"
                  onClick={() => setOpen(isOpen ? null : i)}
                  aria-expanded={isOpen}
                  aria-controls={`faq-${i}`}
                  className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left font-display text-lg font-semibold"
                >
                  {f.q}
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    className="flex size-8 shrink-0 items-center justify-center rounded-full bg-secondary text-secondary-foreground"
                  >
                    <Plus className="size-4" aria-hidden="true" />
                  </motion.span>
                </button>
              </h3>
              <AnimatePresence initial={false}>
                {isOpen && (
                  <motion.div
                    id={`faq-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <p className="px-6 pb-6 leading-relaxed text-muted-foreground">{f.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.li>
          )
        })}
      </ul>
    </section>
  )
}
