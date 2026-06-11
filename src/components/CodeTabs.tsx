import { Tabs, TabsList, TabsTrigger, TabsContent } from './ui/tabs'
import { CopyButton } from './CopyButton'

export function CodeTabs({ js, curl }: { js: string; curl: string }) {
  return (
    <Tabs defaultValue="js">
      <TabsList>
        <TabsTrigger value="js">JavaScript</TabsTrigger>
        <TabsTrigger value="curl">cURL</TabsTrigger>
      </TabsList>
      <TabsContent value="js">
        <div className="relative rounded-md bg-muted px-4 py-3 font-mono text-sm">
          <pre className="overflow-x-auto whitespace-pre-wrap"><code>{js}</code></pre>
          <div className="absolute right-2 top-2">
            <CopyButton code={js} />
          </div>
        </div>
      </TabsContent>
      <TabsContent value="curl">
        <div className="relative rounded-md bg-muted px-4 py-3 font-mono text-sm">
          <pre className="overflow-x-auto whitespace-pre-wrap"><code>{curl}</code></pre>
          <div className="absolute right-2 top-2">
            <CopyButton code={curl} />
          </div>
        </div>
      </TabsContent>
    </Tabs>
  )
}
