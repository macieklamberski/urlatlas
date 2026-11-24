import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['is-programmer.com'] }

const feedChecks = { postId: digitsRegex }
const pageChecks = feedChecks

// The blog hosts refuse connections on port 443, and every page links its feeds over http.
const feeds = feedRows([
  { key: 'post-comments', main: 'http://{host}/posts/{postId}.rss' },
  {
    key: 'posts',
    main: 'http://{host}/feed',
    aliases: [
      'http://{host}/posts.rss',
      'http://{host}/feed.rss',
      'http://{host}/rss',
      'http://{host}/?format=rss',
    ],
  },
  { key: 'comments', main: 'http://{host}/comments.rss' },
  { key: 'messages', main: 'http://{host}/messages.rss' },
  { key: 'site', main: 'http://{host}/site.rss' },
])

// A post page is /posts/{postId}, with or without `.html`.
const pages = pageRows([
  {
    key: 'post',
    main: '{scheme}://{blog}.{domain}/posts/{postId}{/tail*}',
    aliases: ['{scheme}://{blog}.{domain}/posts/{postId}.html{/tail*}'],
  },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const isProgrammer = {
  hosts,
  feeds: defineFeedUrls('is-programmer', feeds, { hosts, checks: feedChecks }),
  pages: definePageUrls(pages, { hosts, checks: pageChecks }),
} satisfies Platform
