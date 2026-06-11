export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="mt-20 border-t border-[var(--line)] px-4 pb-14 pt-10 text-[var(--sea-ink-soft)]">
      <div className="page-wrap flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:text-left">
        <p className="m-0 text-sm">
          &copy; {year} Jejak Masjid &amp; Qiyam. Open data, open source.
        </p>
        <div className="flex gap-4 text-sm">
          <a
            href="https://jejakmasjid.com"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--sea-ink)]"
          >
            Jejak Masjid
          </a>
          <a
            href="https://qiyam.app"
            target="_blank"
            rel="noopener noreferrer"
            className="transition hover:text-[var(--sea-ink)]"
          >
            Qiyam
          </a>
        </div>
      </div>
    </footer>
  )
}
