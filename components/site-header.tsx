'use client'

import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'motion/react'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

const links = [
  { href: '#cerita', label: 'Cerita Kami' },
  { href: '#founder', label: 'Founder' },
  { href: '#kenapa', label: 'Kenapa Dipanggang' },
  { href: '#rasa', label: 'Rasa' },
  { href: '#pesan', label: 'Paket' },
  { href: '#faq', label: 'FAQ' },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4">
      <div
        className={cn(
          'mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 py-2 transition-all duration-300 md:px-6',
          scrolled ? 'bg-card/95 text-foreground shadow-lg backdrop-blur' : 'bg-transparent text-primary-foreground',
        )}
      >
        <a href="#beranda" className="flex items-center gap-2 font-display text-2xl font-bold" aria-label="Potatopia beranda">
          <span
            className={cn(
              'flex size-9 items-center justify-center rounded-full text-lg',
              scrolled ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground',
            )}
            aria-hidden="true"
          >
            P
          </span>
          Potatopia
        </a>

        <nav aria-label="Navigasi utama" className="hidden items-center gap-6 lg:flex">
          {links.map((l) => (
            <a key={l.href} href={l.href} className="text-sm font-semibold opacity-90 transition-opacity hover:opacity-100">
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.a
            href="#pesan"
            whileHover={{ scale: 1.05, rotate: -2 }}
            whileTap={{ scale: 0.96 }}
            className="hidden rounded-full bg-secondary px-5 py-2.5 text-sm font-bold text-secondary-foreground sm:inline-block"
          >
            Pesan Sekarang
          </motion.a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Tutup menu' : 'Buka menu'}
            className="flex size-10 items-center justify-center rounded-full lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            aria-label="Navigasi mobile"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.98 }}
            transition={{ duration: 0.22 }}
            className="mx-auto mt-2 flex max-w-6xl flex-col gap-1 rounded-3xl bg-card p-4 text-foreground shadow-xl lg:hidden"
          >
            {links.map((l) => (
              <a
                key={l.href}
                href={l.href}
                onClick={() => setOpen(false)}
                className="rounded-2xl px-4 py-3 font-display text-lg font-semibold hover:bg-muted"
              >
                {l.label}
              </a>
            ))}
            <a
              href="#pesan"
              onClick={() => setOpen(false)}
              className="mt-2 rounded-full bg-primary px-4 py-3 text-center font-bold text-primary-foreground"
            >
              Pesan Sekarang
            </a>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
