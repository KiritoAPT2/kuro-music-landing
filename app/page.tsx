import { SiteHeader } from '@/components/site-header'
import { Hero } from '@/components/hero'
import { Features } from '@/components/features'
import { Screenshots } from '@/components/screenshots'
import { CallToAction } from '@/components/call-to-action'
import { SiteFooter } from '@/components/site-footer'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Features />
        <Screenshots />
        <CallToAction />
      </main>
      <SiteFooter />
    </>
  )
}
