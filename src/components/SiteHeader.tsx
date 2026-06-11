export function SiteHeader() {
  return (
    <header className="border-b bg-zinc-50 dark:bg-zinc-900">
      <div className="mx-auto flex max-w-5xl items-center justify-between px-6 py-3" style={{ height: '56px' }}>
        <span className="font-semibold">Masjid Sentral</span>
        <a
          href="https://github.com/masjidsentral"
          target="_blank"
          rel="noopener noreferrer"
          className="text-sm text-muted-foreground hover:underline"
        >
          GitHub
        </a>
      </div>
    </header>
  )
}
