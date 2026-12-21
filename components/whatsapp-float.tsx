'use client'

import { motion } from 'motion/react'
import { MessageCircle } from 'lucide-react'
import { whatsappLink } from '@/lib/site'

export function WhatsappFloat() {
  return (
    <motion.a
      href={whatsappLink('Halo Potatopia! Saya mau pesan keripik kentang panggangnya.')}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat Potatopia di WhatsApp"
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1.2, type: 'spring', stiffness: 260, damping: 16 }}
      whileHover={{ scale: 1.1, rotate: -8 }}
      whileTap={{ scale: 0.92 }}
      className="fixed bottom-5 right-5 z-40 flex size-16 items-center justify-center rounded-full border-4 border-crust bg-secondary text-secondary-foreground shadow-xl"
    >
      <MessageCircle className="size-7" aria-hidden="true" />
    </motion.a>
  )
}
