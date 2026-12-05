import { defineFaviconUrls } from '../utils/favicons.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { faviconRows, feedRows, pageRows } from '../utils/rows.js'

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

const pages = pageRows([{ key: 'profile', main: '{scheme}://{host}/profile/{handle}{/tail*}' }])

const favicons = faviconRows([
  {
    key: 'api',
    main: 'https://public.api.bsky.app/xrpc/app.bsky.actor.getProfile?actor={handle}',
    isBuildOnly: true,
    pointers: ['/avatar'],
  },
])

export const bluesky = definePlatform({
  hosts,
  feeds: defineFeedUrls('bluesky', feeds),
  pages: definePageUrls(pages, { hosts, lenient: { textCase: true, hostWww: false } }),
  favicons: defineFaviconUrls('bluesky', favicons),
})
