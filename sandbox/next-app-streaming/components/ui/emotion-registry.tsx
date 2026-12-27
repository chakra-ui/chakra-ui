"use client"

import createCache from "@emotion/cache"
import { CacheProvider } from "@emotion/react"
import { useServerInsertedHTML } from "next/navigation"
import { useState } from "react"

function createRegistry() {
  const cache = createCache({ key: "css" })
  cache.compat = true

  const previousInsert = cache.insert
  let inserted: string[] = []

  cache.insert = (...args) => {
    const serialized = args[1]
    if (cache.inserted[serialized.name] === undefined) {
      inserted.push(serialized.name)
    }
    return previousInsert(...args)
  }

  const flush = () => {
    const previouslyInserted = inserted
    inserted = []
    return previouslyInserted
  }

  return { cache, flush }
}

let browserRegistry: ReturnType<typeof createRegistry> | undefined

function getRegistry() {
  if (typeof window === "undefined") return createRegistry()

  // Next.js remounts the root layout after an error. A second cache would break
  // the CSS layer order, so reuse the first one.
  return (browserRegistry ??= createRegistry())
}

export function EmotionRegistry({ children }: { children: React.ReactNode }) {
  const [{ cache, flush }] = useState(getRegistry)

  useServerInsertedHTML(() => {
    const names = flush()
    if (names.length === 0) return null

    const styles = names.map((name) => cache.inserted[name]).join("")

    return (
      <style
        data-emotion={`${cache.key} ${names.join(" ")}`}
        dangerouslySetInnerHTML={{ __html: styles }}
      />
    )
  })

  return <CacheProvider value={cache}>{children}</CacheProvider>
}
