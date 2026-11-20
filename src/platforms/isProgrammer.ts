import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['is-programmer.com'] }

// A post id is digits.
const checks = { postId: digitsRegex }

const feeds = [
  { key: 'post-comments', main: '{scheme}://{host}/posts/{postId}.rss' },
  {
    key: 'posts',
    main: '{scheme}://{host}/feed',
    aliases: [
      '{scheme}://{host}/posts.rss',
      '{scheme}://{host}/feed.rss',
      '{scheme}://{host}/rss',
      '{scheme}://{host}/?format=rss',
    ],
  },
  { key: 'comments', main: '{scheme}://{host}/comments.rss' },
  { key: 'messages', main: '{scheme}://{host}/messages.rss' },
  { key: 'site', main: '{scheme}://{host}/site.rss' },
] as const

const pages = [] as const

export const isProgrammer = {
  hosts,
  feeds: defineFeedUrls('is-programmer', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
