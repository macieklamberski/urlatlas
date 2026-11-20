import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['lobste.rs'] }

// A top page links its feed as /top/{period}.rss, which /top/{period}/rss redirects to. /top/rss
// and /top.rss redirect to the one-week feed, so their rows only claim.
const feeds = [
  { key: 'tag', main: 'https://lobste.rs/t/{tags}.rss' },
  { key: 'domain', main: 'https://lobste.rs/domains/{domain}.rss' },
  { key: 'user-stories', main: 'https://lobste.rs/~{username}/stories.rss' },
  { key: 'stories', main: 'https://lobste.rs/rss' },
  // A reader's private feed, filtered by their settings, is claimed and never built.
  { key: 'private', main: 'https://lobste.rs/rss?token={token}' },
  // Removal candidate: a feed of one setting the reader picks.
  {
    key: 'top',
    main: 'https://lobste.rs/top/{period}.rss',
    aliases: [
      'https://lobste.rs/top/{period}/rss',
      'https://lobste.rs/top/rss',
      'https://lobste.rs/top.rss',
    ],
  },
  { key: 'newest', main: 'https://lobste.rs/newest.rss' },
  { key: 'comments', main: 'https://lobste.rs/comments.rss' },
] as const

const pages = [] as const

export const lobsters = {
  hosts,
  feeds: defineFeedUrls('lobsters', feeds),
  pages: defineUrls(pages),
} satisfies Platform
