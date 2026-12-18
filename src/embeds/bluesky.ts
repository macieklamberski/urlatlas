import { hosts } from '../pages/bluesky.js'
import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// A DID is `did:{method}:{id}`, as `did:plc:…` or `did:web:example.com`. The embed answers 400
// to a handle, and a handle maps onto no DID offline. A did:web DID escapes its port's colon as
// `%3A`, which is part of the DID, so the rows read and write it as written.
const didRegex = /^did:[a-z]+:[\w.:%-]+$/

// A handle is a domain name of two or more labels, as `alice.bsky.social`.
const handleRegex = /^[a-z\d-]+(?:\.[a-z\d-]+)+$/i

const embedHosts = { exact: [...hosts.exact, 'embed.bsky.app'] }

const checks = { did: didRegex, handle: handleRegex }

// The embed lives on embed.bsky.app alone, whatever host the post was read on. The post page on
// any app host names the same post under the same DID. The embed answers 302 from a trailing
// slash and 404 to its route words in capitals.
const embeds = embedRows([
  {
    key: 'post',
    main: 'https://embed.bsky.app/embed/{+did}/app.bsky.feed.post/{rkey}',
    aliases: ['{scheme}://{host}/profile/{+did}/post/{rkey}'],
    page: { main: 'https://bsky.app/profile/{+did}/post/{rkey}' },
  },
  // A post addressed by its author's handle, as a `<bluesky-post>` element's blockquote links it.
  // The main URL writes the embed with the handle, which answers 400 until the handle is resolved
  // to a DID, and the page shows the post under either.
  {
    key: 'post',
    main: 'https://embed.bsky.app/embed/{handle}/app.bsky.feed.post/{rkey}',
    aliases: ['{scheme}://{host}/profile/{handle}/post/{rkey}'],
    page: { main: 'https://bsky.app/profile/{handle}/post/{rkey}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { textCase: true, trailingSlash: true },
}

export const bluesky = defineEmbedUrls(embeds, embedOptions)
