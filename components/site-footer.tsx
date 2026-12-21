import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/site'
import { WordReveal } from './word-reveal'

export function SiteFooter() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="mx-auto flex max-w-6xl flex-col gap-12 px-5 py-20">
        <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <WordReveal
            accentClassName="text-secondary"
            className="text-5xl font-bold leading-[0.95] md:text-7xl"
            lines={[{ text: 'Kriuk dulu,' }, { text: 'cerita kemudian.', accent: true }]}
          />
          <a
            href={whatsappLink('Halo Potatopia! Saya mau tanya-tanya soal keripik kentangnya.')}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-secondary px-6 py-4 font-display text-lg font-bold text-secondary-foreground transition-transform hover:-rotate-2 hover:scale-105"
          >
            <MessageCircle className="size-5" aria-hidden="true" />
            Chat admin
          </a>
        </div>

        <div className="flex flex-col gap-4 border-t border-primary-foreground/20 pt-8 text-sm text-primary-foreground/80 md:flex-row md:justify-between">
          <p className="font-display text-2xl font-bold text-primary-foreground">Potatopia</p>
          <p>Didirikan oleh Isnaini Hasanah & Kisela Setiani</p>
          <p>{`© ${new Date().getFullYear()} Potatopia. Baked, not fried.`}</p>
        </div>
      </div>
    </footer>
  )
}
