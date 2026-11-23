import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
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
    main: '{scheme}://{blog}.{domain}/posts/{postId}/{*}',
    aliases: ['{scheme}://{blog}.{domain}/posts/{postId}.html/{*}'],
  },
  { key: 'blog', main: '{scheme}://{blog}.{domain}/{*}' },
])

export const isProgrammer = {
  hosts,
  feeds: defineFeedUrls('is-programmer', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks }),
} satisfies Platform
