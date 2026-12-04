const programs = [
  {
    title: 'Strength Foundations',
    level: 'All levels',
    description:
      'Learn the squat, hinge, press, and pull with coached sets and steady, progressive loading.',
  },
  {
    title: 'Barbell Performance',
    level: 'Intermediate',
    description:
      'Heavy compound lifts, bar speed work, and monthly max-effort tests to track real progress.',
  },
  {
    title: 'Conditioning Lab',
    level: 'All levels',
    description:
      'Intervals on sleds, rowers, and assault bikes that build work capacity without wrecking recovery.',
  },
  {
    title: 'Open Floor',
    level: 'Members',
    description:
      'Full access to racks, platforms, and dumbbells whenever the gym is open. Train on your own plan.',
  },
]

export function Programs() {
  return (
    <section
      id="programs"
      aria-labelledby="programs-title"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28"
    >
      <div className="max-w-2xl">
        <p className="text-sm font-semibold tracking-[0.2em] text-brand-strong uppercase">Programs</p>
        <h2
          id="programs-title"
          className="mt-3 font-display text-5xl leading-none font-extrabold uppercase sm:text-6xl"
        >
          Built around real strength
        </h2>
        <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
          Every program has a clear progression, so you always know what to lift next and why.
        </p>
      </div>
      <ul className="mt-14 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2">
        {programs.map((program) => (
          <li key={program.title} className="bg-card p-8 sm:p-10">
            <p className="text-xs font-semibold tracking-[0.15em] text-muted-foreground uppercase">
              {program.level}
            </p>
            <h3 className="mt-3 font-display text-3xl font-bold uppercase">{program.title}</h3>
            <p className="mt-4 leading-relaxed text-muted-foreground">{program.description}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
