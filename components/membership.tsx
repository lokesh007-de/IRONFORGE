import { Check } from 'lucide-react'
import { CtaLink } from '@/components/cta-link'
import { cn } from '@/lib/utils'

const tiers = [
  {
    name: 'Drop-in',
    price: '$15',
    period: 'per class',
    description: 'Try a session before you commit.',
    features: ['One coached class', 'Locker room and showers', 'No commitment'],
    featured: false,
  },
  {
    name: 'Core',
    price: '$59',
    period: 'per month',
    description: 'Everything you need to train consistently.',
    features: ['Unlimited strength classes', 'Open floor access', 'Two guest passes each month'],
    featured: true,
  },
  {
    name: 'Unlimited',
    price: '$89',
    period: 'per month',
    description: 'For athletes chasing a specific goal.',
    features: [
      'Everything in Core',
      'Barbell Performance and Conditioning Lab',
      'One personal training session each month',
    ],
    featured: false,
  },
]

export function Membership() {
  return (
    <section
      id="membership"
      aria-labelledby="membership-title"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.2em] text-brand-strong uppercase">Membership</p>
        <h2
          id="membership-title"
          className="mt-3 font-display text-5xl leading-none font-extrabold uppercase sm:text-6xl"
        >
          Simple plans, no surprises
        </h2>
      </div>
      <div className="mt-14 grid gap-6 lg:grid-cols-3">
        {tiers.map((tier) => (
          <article
            key={tier.name}
            className={cn(
              'flex flex-col rounded-lg border p-8',
              tier.featured ? 'border-primary bg-primary text-primary-foreground' : 'border-border bg-card',
            )}
          >
            <h3 className="font-display text-2xl font-bold uppercase">{tier.name}</h3>
            {tier.featured && (
              <p className="mt-1 text-xs font-semibold tracking-wider text-brand uppercase">Most popular</p>
            )}
            <p className={cn('mt-4 text-sm', tier.featured ? 'text-primary-foreground/80' : 'text-muted-foreground')}>
              {tier.description}
            </p>
            <p className="mt-6 font-display text-6xl leading-none font-extrabold">
              {tier.price}
              <span className="ml-2 text-base font-medium opacity-75">{tier.period}</span>
            </p>
            <ul className="mt-8 flex flex-col gap-3 text-sm">
              {tier.features.map((feature) => (
                <li key={feature} className="flex items-start gap-3">
                  <Check
                    aria-hidden="true"
                    className={cn('mt-0.5 size-4 shrink-0', tier.featured ? 'text-brand' : 'text-brand-strong')}
                  />
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
            <CtaLink
              href="#visit"
              variant={tier.featured ? 'brand' : 'outline'}
              className="mt-10 w-full"
            >
              Choose {tier.name}
            </CtaLink>
          </article>
        ))}
      </div>
    </section>
  )
}
