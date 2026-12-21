import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Marquee } from '@/components/marquee'
import { Story } from '@/components/story'
import { Founders } from '@/components/founders'
import { WhyBaked } from '@/components/why-baked'
import { Flavors } from '@/components/flavors'
import { OrderSection } from '@/components/order-section'
import { Faq } from '@/components/faq'
import { SiteFooter } from '@/components/site-footer'
import { WhatsappFloat } from '@/components/whatsapp-float'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Marquee />
        <Story />
        <Founders />
        <WhyBaked />
        <Flavors />
        <OrderSection />
        <Faq />
      </main>
      <SiteFooter />
      <WhatsappFloat />
    </>
  )
}
