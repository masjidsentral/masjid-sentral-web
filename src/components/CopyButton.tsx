import { useState } from 'react'
import { Copy, Check } from 'lucide-react'
import { Button } from './ui/button'

export function CopyButton({ code }: { code: string }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      setTimeout(() => setCopied(false), 1500)
    } catch {
      // clipboard unavailable (non-HTTPS) or permission denied — silently no-op
    }
  }
  return (
    <Button size="sm" variant="ghost" onClick={copy} aria-label="Copy code">
      {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
    </Button>
  )
}
