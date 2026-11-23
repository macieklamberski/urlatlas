import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['is-programmer.com'] }

// A post id is digits.
const checks = { postId: digitsRegex }

const feeds = feedRows([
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
])

// A post page is /posts/{postId}, with or without `.html`.
const pages = pageRows([
  {
    key: 'post',
    main: '{scheme}://{host}/posts/{postId}/{*}',
    aliases: ['{scheme}://{host}/posts/{postId}.html/{*}'],
  },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
])

export const isProgrammer = {
  hosts,
  feeds: defineFeedUrls('is-programmer', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
