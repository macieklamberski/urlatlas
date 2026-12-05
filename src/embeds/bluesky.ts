import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'

// The player lives on embed.bsky.app alone, whatever host the post was read on. It answers 400 to
// a handle and takes a DID.
const embeds = pageRows([
  { key: 'post', main: 'https://embed.bsky.app/embed/{handle}/app.bsky.feed.post/{rkey}' },
])

export const bluesky = /* @__PURE__ */ defineTable(embeds, { lenient: { hostWww: true } })
