import { hosts } from '../platforms/bluesky.js'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// A DID is `did:{method}:{id}`, as `did:plc:…` or `did:web:example.com`. The embed answers 400
// to a handle, and a handle maps onto no DID offline.
const didRegex = /^did:[a-z]+:[\w.:%-]+$/

const checks = { did: didRegex }

// The embed lives on embed.bsky.app alone, whatever host the post was read on. The post page on
// any app host names the same post under the same DID. The embed answers 302 from a trailing
// slash and 404 to its route words in capitals.
const embeds = embedRows([
  {
    key: 'post',
    main: 'https://embed.bsky.app/embed/{did}/app.bsky.feed.post/{rkey}',
    aliases: ['{scheme}://{host}/profile/{did}/post/{rkey}'],
    page: 'https://bsky.app/profile/{did}/post/{rkey}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const bluesky = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
