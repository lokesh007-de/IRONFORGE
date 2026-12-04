const classes = [
  { time: '6:00 AM', name: 'Strength Foundations', level: 'All levels', days: 'Mon, Wed, Fri', coach: 'Maya Ortiz' },
  { time: '9:00 AM', name: 'Saturday Strength', level: 'All levels', days: 'Sat', coach: 'Devon Brooks' },
  { time: '12:00 PM', name: 'Conditioning Lab', level: 'All levels', days: 'Tue, Thu', coach: 'Devon Brooks' },
  { time: '5:30 PM', name: 'Barbell Performance', level: 'Intermediate', days: 'Mon, Wed', coach: 'Jordan Hale' },
  { time: '6:30 PM', name: 'Power Hour', level: 'Advanced', days: 'Tue, Thu', coach: 'Priya Nair' },
]

export function Schedule() {
  return (
    <section
      id="schedule"
      aria-labelledby="schedule-title"
      className="border-y border-border bg-secondary"
    >
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-[0.2em] text-brand-strong uppercase">
              Class schedule
            </p>
            <h2
              id="schedule-title"
              className="mt-3 font-display text-5xl leading-none font-extrabold uppercase sm:text-6xl"
            >
              This week on the floor
            </h2>
          </div>
          <p className="max-w-xs text-sm text-muted-foreground">
            Classes are capped at 14 athletes so every rep gets a coach&apos;s eye.
          </p>
        </div>
        <div className="mt-12 overflow-x-auto rounded-lg border border-border bg-card">
          <table className="w-full min-w-[640px] text-left text-sm">
            <caption className="sr-only">Weekly class schedule with time, class name, level, days, and coach</caption>
            <thead className="border-b border-border bg-muted">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Time</th>
                <th scope="col" className="px-6 py-4 font-semibold">Class</th>
                <th scope="col" className="px-6 py-4 font-semibold">Level</th>
                <th scope="col" className="px-6 py-4 font-semibold">Days</th>
                <th scope="col" className="px-6 py-4 font-semibold">Coach</th>
              </tr>
            </thead>
            <tbody>
              {classes.map((item) => (
                <tr key={`${item.time}-${item.name}`} className="border-b border-border last:border-b-0">
                  <td className="px-6 py-5 font-display text-xl font-bold whitespace-nowrap">{item.time}</td>
                  <td className="px-6 py-5 font-semibold">{item.name}</td>
                  <td className="px-6 py-5 text-muted-foreground">{item.level}</td>
                  <td className="px-6 py-5 text-muted-foreground">{item.days}</td>
                  <td className="px-6 py-5 text-muted-foreground">{item.coach}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
