import { CtaLink } from '@/components/cta-link'

const details = [
  { label: 'Address', value: ['120 Foundry Street', 'Austin, TX 78701'] },
  { label: 'Hours', value: ['Monday to Sunday', '5:00 AM to 11:00 PM'] },
]

export function Visit() {
  return (
    <section
      id="visit"
      aria-labelledby="visit-title"
      className="bg-primary text-primary-foreground"
    >
      <div className="mx-auto grid max-w-6xl gap-14 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:py-28">
        <div>
          <p className="text-sm font-semibold tracking-[0.2em] text-brand uppercase">Visit us</p>
          <h2
            id="visit-title"
            className="mt-3 font-display text-5xl leading-none font-extrabold uppercase sm:text-6xl"
          >
            Your first session is on us
          </h2>
          <p className="mt-5 max-w-lg text-lg leading-relaxed text-primary-foreground/85">
            Book a free 45-minute intro with a coach. We will review your goals, walk you through
            the floor, and build a starter plan you can take home.
          </p>
          <CtaLink href="mailto:hello@ironpulse.example" className="mt-8">
            Email to book
          </CtaLink>
        </div>
        <dl className="grid content-start gap-8 sm:grid-cols-2">
          {details.map((detail) => (
            <div key={detail.label} className="border-t border-current/20 pt-6">
              <dt className="text-xs font-semibold tracking-[0.15em] text-primary-foreground/70 uppercase">
                {detail.label}
              </dt>
              <dd className="mt-3 font-display text-2xl leading-snug font-bold">
                {detail.value.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </dd>
            </div>
          ))}
          <div className="border-t border-current/20 pt-6">
            <dt className="text-xs font-semibold tracking-[0.15em] text-primary-foreground/70 uppercase">
              Phone
            </dt>
            <dd className="mt-3 font-display text-2xl leading-snug font-bold">
              <a href="tel:+15550100100" className="underline-offset-4 hover:underline focus-visible:underline">
                (555) 010-0100
              </a>
            </dd>
          </div>
          <div className="border-t border-current/20 pt-6">
            <dt className="text-xs font-semibold tracking-[0.15em] text-primary-foreground/70 uppercase">
              Email
            </dt>
            <dd className="mt-3 font-display text-2xl leading-snug font-bold break-all">
              <a
                href="mailto:hello@ironpulse.example"
                className="underline-offset-4 hover:underline focus-visible:underline"
              >
                hello@ironpulse.example
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  )
}
