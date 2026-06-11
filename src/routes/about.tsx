import { createFileRoute } from '@tanstack/react-router'
import { PageWrapper } from '../components/PageWrapper'

export const Route = createFileRoute('/about')({
  component: About,
  head: () => ({
    meta: [{ title: 'About — Masjid Sentral' }],
  }),
})

function About() {
  return (
    <PageWrapper>
      <h1 className="mb-4 text-4xl font-bold">About Masjid Sentral</h1>
      <p className="max-w-2xl text-base leading-8 text-muted-foreground">
        Masjid Sentral is a community-owned open database of every masjid, surau, and musolla in
        Malaysia. It provides a canonical, deduplicated REST API that any developer can read freely
        and write to with an API key. Maintained jointly by{' '}
        <a href="https://jejakmasjid.com" target="_blank" rel="noopener noreferrer" className="underline">
          Jejak Masjid
        </a>{' '}
        and{' '}
        <a href="https://qiyam.app" target="_blank" rel="noopener noreferrer" className="underline">
          Qiyam
        </a>
        , open to the broader developer community.
      </p>
    </PageWrapper>
  )
}
