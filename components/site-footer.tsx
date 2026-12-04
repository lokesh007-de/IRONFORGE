export function SiteFooter() {
  return (
    <footer className="border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="font-display text-lg font-extrabold tracking-wide text-foreground uppercase">IronPulse</p>
        <p>&copy; {new Date().getFullYear()} IronPulse Strength and Conditioning. All rights reserved.</p>
        <a href="#top" className="font-medium text-foreground underline-offset-4 hover:underline focus-visible:underline">
          Back to top
        </a>
      </div>
    </footer>
  )
}
