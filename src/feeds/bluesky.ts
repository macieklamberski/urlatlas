import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'
import { slashlessRegex } from '../utils/urls.js'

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

export const bluesky = defineFeedUrls('bluesky', feeds, { checks })
