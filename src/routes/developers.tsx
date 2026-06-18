import { createFileRoute } from '@tanstack/react-router'
import { useEffect, useRef } from 'react'
import { GettingStartedSection } from '../components/GettingStartedSection'
import { PageWrapper } from '../components/PageWrapper'

export const Route = createFileRoute('/developers')({
  component: DevelopersPage,
  head: () => ({
    meta: [
      { title: 'Developer Portal — Masjid Sentral API' },
      { name: 'description', content: 'Open database of every masjid, surau, and musolla in Malaysia' },
    ],
  }),
})

// ─── Scalar API Reference — client-only (T-05-06 SSR guard) ──────────────────

// In dev mode, the production API is not deployed yet — use local Wrangler dev server.
// In production, use the deployed API base URL from the environment variable.
// Fallback to the canonical production URL when VITE_API_BASE_URL is not set at build time.
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? 'https://api.masjidsentral.workers.dev'
const OPENAPI_URL = import.meta.env.DEV
  ? 'http://localhost:8787/openapi.json'
  : `${API_BASE}/openapi.json`

function initScalar(container: HTMLDivElement) {
  ;(window as any).Scalar.createApiReference(container, {
    url: OPENAPI_URL,
    hideTestRequestButton: true, // T-05-05: disable live sandbox (deferred D-06)
  })
}

function ScalarApiReference() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    // Pitfall 2: Scalar is browser-only — guard against SSR (T-05-06)
    // Pitfall 3: use JS API (Scalar.createApiReference), not the attribute approach
    if (typeof window === 'undefined' || !containerRef.current) return

    if ((window as any).Scalar) {
      // Script already loaded (cached or sync-loaded before hydration)
      initScalar(containerRef.current)
    } else {
      // CDN script not yet evaluated — wait for load event on the existing <script> tag
      const existing = document.querySelector<HTMLScriptElement>(
        'script[src*="@scalar/api-reference"]',
      )
      if (existing) {
        const container = containerRef.current
        existing.addEventListener('load', () => initScalar(container), { once: true })
        existing.addEventListener('error', () => {
          container.innerHTML =
            '<p style="color: var(--muted-foreground); font-size: 0.875rem">API Reference failed to load. Please refresh or visit <a href="https://api.masjidsentral.workers.dev/openapi.json">openapi.json</a> directly.</p>'
        }, { once: true })
      }
    }
  }, [])

  return <div ref={containerRef} />
}

// ─── Page component ───────────────────────────────────────────────────────────

function DevelopersPage() {
  return (
    <PageWrapper>
      {/* Display title + subtitle */}
      <div className="mb-10">
        <h1 className="text-4xl font-semibold leading-tight">Masjid Sentral API</h1>
        <p className="mt-2 text-lg text-muted-foreground">
          Open database of every masjid, surau, and musolla in Malaysia
        </p>
      </div>

      {/* Getting Started card */}
      <GettingStartedSection />

      {/* Authentication — 48px top margin (UI-SPEC 2xl spacing) */}
      <section className="mt-12">
        <h2 className="mb-3 text-2xl font-semibold">Authentication</h2>
        <p className="text-sm text-muted-foreground">
          Read endpoints are open — no API key needed. Write endpoints (POST, PATCH) require an API
          key passed as <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-xs">Authorization: Bearer &lt;key&gt;</code>.
        </p>
      </section>

      {/* Usage Policy — 48px top margin (UI-SPEC 2xl spacing) */}
      <section className="mt-12">
        <h2 className="mb-3 text-2xl font-semibold">Usage Policy</h2>
        <p className="text-sm text-muted-foreground">
          No hard rate limits in v1. These are open, community-maintained endpoints — please do not
          hammer the API. Cache responses where possible.
        </p>
      </section>

      {/* API Reference — 48px top margin (UI-SPEC 2xl spacing) */}
      <section className="mt-12">
        <h2 className="mb-3 text-2xl font-semibold">API Reference</h2>
        <p className="mb-6 text-sm text-muted-foreground">
          All v1 endpoints documented below. Expand any endpoint to see parameters, request body,
          and example responses.
        </p>
        <ScalarApiReference />
      </section>
    </PageWrapper>
  )
}
