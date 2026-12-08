import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, urlRows } from '../utils/rows.js'
import { slashlessRegex } from '../utils/urls.js'

export const hosts = { exact: ['bsky.app', 'deer.social', 'main.bsky.dev'] }

// A handle is a DID or a domain name, one path segment either way. A did:web DID escapes its port's
// colon as `%3A`, which is part of the DID, so the feed reads and writes the segment as written.
const checks = { handle: slashlessRegex }

// web-cdn.bsky.app and main.bsky.dev serve the same app and the same feeds under the same paths.
// main.bsky.dev links each post on main.bsky.dev.
const feeds = feedRows([
  {
    key: 'posts',
    main: 'https://bsky.app/profile/{+handle}/rss',
    aliases: ['https://web-cdn.bsky.app/profile/{+handle}/rss'],
  },
  { key: 'posts', main: 'https://main.bsky.dev/profile/{+handle}/rss' },
])

const pages = urlRows([{ key: 'profile', main: '{scheme}://{host}/profile/{handle}{/tail*}' }])

export const bluesky = definePlatform({
  hosts,
  feeds: defineFeedUrls('bluesky', feeds, { checks }),
  pages: definePageUrls(pages, { hosts, lenient: { textCase: true, hostWww: false } }),
})
