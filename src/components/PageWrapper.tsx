import type { ReactNode } from 'react'

export function PageWrapper({ children }: { children: ReactNode }) {
  return (
    <main className="mx-auto max-w-5xl px-6 py-16">
      {children}
    </main>
  )
}
