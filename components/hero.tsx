import Image from 'next/image'
import { CtaLink } from '@/components/cta-link'

const highlights = [
  'Open 5am to 11pm, every day',
  'Coached classes every hour',
  'Monthly plans with no contracts',
]

export function Hero() {
  return (
    <section
      id="top"
      aria-labelledby="hero-title"
      className="relative isolate flex min-h-[90svh] items-end overflow-hidden bg-primary text-primary-foreground"
    >
      <Image
        src="/images/hero-gym.png"
        alt="Athlete gripping a loaded barbell on a dimly lit strength floor under warm overhead lamps"
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover object-[65%_50%]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-linear-to-r from-primary via-primary/80 to-primary/10"
      />
      <div className="mx-auto w-full max-w-6xl px-4 pt-32 pb-14 sm:px-6 lg:pb-20">
        <p className="animate-in fade-in slide-in-from-bottom-2 duration-700 text-sm font-semibold tracking-[0.2em] text-brand uppercase motion-reduce:animate-none">
          Strength and conditioning gym
        </p>
        <h1
          id="hero-title"
          className="animate-in fade-in slide-in-from-bottom-4 mt-4 max-w-3xl font-display text-6xl leading-[0.9] font-extrabold uppercase duration-700 delay-100 sm:text-7xl lg:text-8xl motion-reduce:animate-none"
        >
          Train heavy. Recover smart. Show up daily.
        </h1>
        <p className="animate-in fade-in slide-in-from-bottom-4 mt-6 max-w-xl text-lg leading-relaxed text-primary-foreground/85 duration-700 delay-200 motion-reduce:animate-none">
          Coached strength classes, open floor access, and personal training for every level. Your
          first session is free.
        </p>
        <div className="animate-in fade-in slide-in-from-bottom-4 mt-8 flex flex-wrap gap-3 duration-700 delay-300 motion-reduce:animate-none">
          <CtaLink href="#visit" variant="brand">
            Book a free intro
          </CtaLink>
          <CtaLink href="#schedule" variant="outline">
            View class schedule
          </CtaLink>
        </div>
        <ul className="animate-in fade-in mt-12 grid gap-3 border-t border-current/20 pt-6 text-sm duration-700 delay-500 sm:grid-cols-3 motion-reduce:animate-none">
          {highlights.map((highlight) => (
            <li key={highlight} className="text-primary-foreground/80">
              {highlight}
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
