import { Hero } from '@/components/hero'
import { Membership } from '@/components/membership'
import { Programs } from '@/components/programs'
import { Schedule } from '@/components/schedule'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Visit } from '@/components/visit'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main id="main">
        <Hero />
        <Programs />
        <Schedule />
        <Membership />
        <Visit />
      </main>
      <SiteFooter />
    </>
  )
}
