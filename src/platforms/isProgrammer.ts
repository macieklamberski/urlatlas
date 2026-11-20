import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['is-programmer.com'] }

const feeds = defineFeedUrls(
  'is-programmer',
  [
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
  ],
  // A post id is digits.
  {
    hosts: { tenants: hosts.tenants },
    checks: { postId: digitsRegex },
  },
)

export const isProgrammer = {
  hosts,
  feeds,
} satisfies Platform
