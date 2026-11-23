import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['bsky.app', 'deer.social', 'main.bsky.dev'] }

// web-cdn.bsky.app and main.bsky.dev serve the same app and the same feeds under the same paths.
// main.bsky.dev links each post on main.bsky.dev.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://bsky.app/profile/{handle}/rss',
    aliases: ['https://web-cdn.bsky.app/profile/{handle}/rss'],
  },
  { key: 'posts', main: 'https://main.bsky.dev/profile/{handle}/rss' },
])

// A profile is read on a host as listed, never with `www` in front of it.
const isListedHost = (value: string): boolean => {
  return hosts.exact.includes(value)
}

const pages = pageRows([
  {
    key: 'profile',
    main: '{scheme}://{host}/profile/{handle}/{*}',
    checks: { host: isListedHost },
  },
])

export const bluesky = {
  hosts,
  feeds: defineFeedUrls('bluesky', feeds),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
