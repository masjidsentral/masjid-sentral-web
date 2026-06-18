import { CodeTabs } from './CodeTabs'

// D-05: Selangor fetch example (state=my-sgr) — verbatim from UI-SPEC Code Examples
const API_BASE = 'https://api.masjidsentral.workers.dev'

const JS_EXAMPLE = `const response = await fetch('${API_BASE}/masjids?state=my-sgr')
const { data, meta } = await response.json()
console.log(\`Found \${meta.total} masjids\`)`

const CURL_EXAMPLE = `curl "${API_BASE}/masjids?state=my-sgr"`

export function GettingStartedSection() {
  return (
    <section className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-950">
      <h2 className="mb-3 text-xl font-semibold">Getting Started</h2>
      <p className="mb-4 text-sm text-muted-foreground">
        Query every masjid and surau in Malaysia with a single HTTP call. No account needed — the read API is open.
      </p>
      <div className="mb-4">
        <span className="text-sm font-medium">Base URL</span>
        <code className="ml-2 rounded bg-muted px-1.5 py-0.5 text-sm font-mono">
          {API_BASE}
        </code>
      </div>
      <div>
        <p className="mb-2 text-sm font-medium">Fetch masjids in Selangor</p>
        <CodeTabs js={JS_EXAMPLE} curl={CURL_EXAMPLE} />
      </div>
    </section>
  )
}
