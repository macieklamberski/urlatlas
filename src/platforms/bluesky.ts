import { defineTable } from 'urlmason'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows, playerRows } from '../utils/rows.js'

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

// The player lives on embed.bsky.app alone, whatever host the post was read on. It answers 400 to
// a handle and takes a DID.
const players = playerRows([
  { key: 'post', main: 'https://embed.bsky.app/embed/{handle}/app.bsky.feed.post/{rkey}' },
])

export const bluesky = definePlatform({
  hosts,
  feeds: defineFeedUrls('bluesky', feeds),
  pages: definePageUrls(pages, { hosts }),
  players: defineTable(players),
})
