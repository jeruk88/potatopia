'use client'

import { useState } from 'react'
import { motion } from 'motion/react'
import { Check, Minus, Plus, Send } from 'lucide-react'
import { packages, whatsappLink } from '@/lib/site'
import { cn } from '@/lib/utils'
import { WordReveal } from './word-reveal'

const deliveryOptions = ['Kirim ke alamat', 'Ambil sendiri (pick up)']
const flavorOptions = ['Original', 'BBQ', 'Campur Original & BBQ']

export function OrderSection() {
  const [selected, setSelected] = useState(packages[1].id)
  const [qty, setQty] = useState(1)
  const [delivery, setDelivery] = useState(deliveryOptions[0])
  const [flavor, setFlavor] = useState(flavorOptions[0])

  const pkg = packages.find((p) => p.id === selected) ?? packages[0]
  const totalTubes = pkg.tubes * qty

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    const data = new FormData(e.currentTarget)
    const name = String(data.get('name') ?? '').trim()
    const phone = String(data.get('phone') ?? '').trim()
    const address = String(data.get('address') ?? '').trim()
    const notes = String(data.get('notes') ?? '').trim()
    if (!name) return

    const message = [
      'Halo Potatopia! Saya mau pesan keripik kentang panggang:',
      '',
      `Paket: ${pkg.name} (${pkg.tubes} tube)`,
      `Jumlah paket: ${qty}`,
      `Rasa: ${flavor}`,
      `Total: ${totalTubes} tube Potatopia`,
      `Pengambilan: ${delivery}`,
      '',
      `Nama: ${name}`,
      phone ? `No. HP: ${phone}` : '',
      delivery === deliveryOptions[0] && address ? `Alamat: ${address}` : '',
      notes ? `Catatan: ${notes}` : '',
      '',
      'Mohon info total harga, ongkir, dan cara pembayarannya ya. Terima kasih!',
    ]
      .filter((line, i, arr) => line !== '' || arr[i - 1] !== '')
      .join('\n')

    window.open(whatsappLink(message), '_blank', 'noopener,noreferrer')
  }

  return (
    <section id="pesan" className="bg-secondary py-24 text-secondary-foreground md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <p className="mb-6 text-sm font-bold uppercase tracking-widest text-primary">Pesan sekarang</p>
        <WordReveal
          className="max-w-3xl text-4xl font-bold leading-[1.02] sm:text-5xl md:text-6xl"
          lines={[{ text: 'Pilih paketmu,' }, { text: 'kami siapkan kriuknya.', accent: true }]}
        />

        <div role="radiogroup" aria-label="Pilih paket" className="mt-14 grid gap-5 md:grid-cols-3">
          {packages.map((p, i) => {
            const active = p.id === selected
            return (
              <motion.button
                key={p.id}
                type="button"
                role="radio"
                aria-checked={active}
                onClick={() => setSelected(p.id)}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -10, rotate: i === 1 ? 0 : i ? 1.5 : -1.5 }}
                whileTap={{ scale: 0.97 }}
                viewport={{ once: true }}
                transition={{ type: 'spring', stiffness: 220, damping: 18, delay: i * 0.08 }}
                className={cn(
                  'relative flex flex-col gap-3 rounded-3xl border-4 p-6 text-left transition-colors',
                  active
                    ? 'border-crust bg-primary text-primary-foreground shadow-[8px_8px_0_0_var(--crust)]'
                    : 'border-crust/20 bg-card text-card-foreground',
                )}
              >
                {p.badge && (
                  <span className="absolute -top-3 right-5 rounded-full bg-crust px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary-foreground">
                    {p.badge}
                  </span>
                )}
                <div className="flex items-center justify-between">
                  <span className="font-display text-5xl font-bold">{`${p.tubes}×`}</span>
                  <span
                    className={cn(
                      'flex size-8 items-center justify-center rounded-full border-2',
                      active ? 'border-secondary bg-secondary text-secondary-foreground' : 'border-crust/30',
                    )}
                  >
                    {active && <Check className="size-4" aria-hidden="true" />}
                  </span>
                </div>
                <h3 className="font-display text-2xl font-bold">{p.name}</h3>
                <p className={cn('text-sm font-semibold', active ? 'text-secondary' : 'text-primary')}>{p.tagline}</p>
                <p className={cn('leading-relaxed', active ? 'text-primary-foreground/85' : 'text-muted-foreground')}>
                  {p.description}
                </p>
              </motion.button>
            )
          })}
        </div>

        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.7 }}
          className="mt-10 grid gap-8 rounded-[2rem] bg-card p-6 text-card-foreground md:grid-cols-[1fr_1.4fr] md:p-10"
        >
          <div className="flex flex-col gap-6">
            <div>
              <p className="text-sm font-bold uppercase tracking-widest text-primary">Ringkasan pesanan</p>
              <p className="mt-2 font-display text-3xl font-bold">{pkg.name}</p>
              <p className="text-muted-foreground">{`${pkg.tubes} tube per paket · Rasa ${flavor}`}</p>
            </div>

            <div className="flex flex-col gap-2">
              <span id="qty-label" className="text-sm font-semibold">
                Jumlah paket
              </span>
              <div role="group" aria-labelledby="qty-label" className="flex w-fit items-center gap-2 rounded-full bg-muted p-1.5">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Kurangi jumlah"
                  className="flex size-10 items-center justify-center rounded-full bg-card"
                >
                  <Minus className="size-4" />
                </motion.button>
                <output aria-live="polite" className="w-10 text-center font-display text-2xl font-bold">
                  {qty}
                </output>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.85 }}
                  onClick={() => setQty((q) => Math.min(50, q + 1))}
                  aria-label="Tambah jumlah"
                  className="flex size-10 items-center justify-center rounded-full bg-primary text-primary-foreground"
                >
                  <Plus className="size-4" />
                </motion.button>
              </div>
            </div>

            <div className="rounded-2xl bg-muted p-5">
              <p className="text-sm text-muted-foreground">Total yang dipesan</p>
              <motion.p
                key={totalTubes}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="font-display text-4xl font-bold text-primary"
              >
                {`${totalTubes} tube`}
              </motion.p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Harga, ongkir, dan stok dikonfirmasi langsung oleh admin di WhatsApp.
              </p>
            </div>
          </div>

          <div className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Nama lengkap" name="name" placeholder="Contoh: Rina Putri" required autoComplete="name" />
              <Field label="No. WhatsApp (opsional)" name="phone" placeholder="08xxxxxxxxxx" type="tel" autoComplete="tel" />
            </div>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-semibold">Pilih rasa</legend>
              <div className="flex flex-wrap gap-2">
                {flavorOptions.map((opt) => (
                  <label
                    key={opt}
                    className={cn(
                      'cursor-pointer rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                      flavor === opt ? 'border-primary bg-primary text-primary-foreground' : 'border-input',
                    )}
                  >
                    <input
                      type="radio"
                      name="flavor"
                      value={opt}
                      checked={flavor === opt}
                      onChange={() => setFlavor(opt)}
                      className="sr-only"
                    />
                    {opt}
                  </label>
                ))}
              </div>
              {flavor === flavorOptions[2] && (
                <p className="text-xs text-muted-foreground">Pembagian rasa bisa kamu tulis di kolom catatan.</p>
              )}
            </fieldset>

            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 text-sm font-semibold">Metode pengambilan</legend>
              <div className="flex flex-wrap gap-2">
                {deliveryOptions.map((opt) => (
                  <label
                    key={opt}
                    className={cn(
                      'cursor-pointer rounded-full border-2 px-4 py-2 text-sm font-semibold transition-colors has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-ring',
                      delivery === opt ? 'border-primary bg-primary text-primary-foreground' : 'border-input',
                    )}
                  >
                    <input
                      type="radio"
                      name="delivery"
                      value={opt}
                      checked={delivery === opt}
                      onChange={() => setDelivery(opt)}
                      className="sr-only"
                    />
                    {opt}
                  </label>
                ))}
              </div>
            </fieldset>

            {delivery === deliveryOptions[0] && (
              <div className="flex flex-col gap-2">
                <label htmlFor="address" className="text-sm font-semibold">
                  Alamat pengiriman
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  required
                  maxLength={400}
                  autoComplete="street-address"
                  placeholder="Nama jalan, nomor rumah, kecamatan, kota"
                  className="rounded-2xl border-2 border-input bg-background px-4 py-3 outline-none focus:border-primary"
                />
              </div>
            )}

            <Field label="Catatan (opsional)" name="notes" placeholder="Misal: untuk hampers, minta dibungkus kado" />

            <motion.button
              type="submit"
              whileHover={{ scale: 1.03, rotate: -1 }}
              whileTap={{ scale: 0.97 }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-primary px-6 py-4 font-display text-lg font-bold text-primary-foreground shadow-[0_6px_0_0_var(--crust)]"
            >
              <Send className="size-5" aria-hidden="true" />
              Kirim pesanan ke WhatsApp
            </motion.button>
            <p className="text-center text-xs text-muted-foreground">
              Kamu akan diarahkan ke WhatsApp dengan pesan pesanan yang sudah terisi otomatis.
            </p>
          </div>
        </motion.form>
      </div>
    </section>
  )
}

function Field({
  label,
  name,
  ...props
}: { label: string; name: string } & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="text-sm font-semibold">
        {label}
      </label>
      <input
        id={name}
        name={name}
        maxLength={120}
        className="rounded-2xl border-2 border-input bg-background px-4 py-3 outline-none focus:border-primary"
        {...props}
      />
    </div>
  )
}
