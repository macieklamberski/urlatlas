import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.hu', 'www.blog.hu'], tenants: ['blog.hu'] }

// A post path is dated: a four-digit year, then a two-digit month and day. A user id is digits.
const yearRegex = /^\d{4}$/
const twoDigitsRegex = /^\d{2}$/

// Blogs serve `/rss`, `/comments/rss`, `/comments/comments/rss` and `/comments/comments/rss2` with
// the items of the `rss2` feeds their pages link.
const feeds = defineFeedUrls(
  'blog-hu',
  [
    {
      key: 'posts',
      main: '{scheme}://{host}/rss2',
      format: 'rss',
      aliases: ['{scheme}://{host}/rss', '{scheme}://{host}/xml/rss2'],
    },
    { key: 'posts', main: '{scheme}://{host}/atom', format: 'atom' },
    {
      key: 'comments',
      main: '{scheme}://{host}/comments/rss2',
      format: 'rss',
      aliases: [
        '{scheme}://{host}/comments/rss',
        '{scheme}://{host}/comments/comments/rss',
        '{scheme}://{host}/comments/comments/rss2',
      ],
    },
    { key: 'comments', main: '{scheme}://{host}/comments/atom', format: 'atom' },
    {
      key: 'post-comments',
      main: '{scheme}://{host}/{year}/{month}/{day}/{slug}/rss2',
      format: 'rss',
    },
    {
      key: 'post-comments',
      main: '{scheme}://{host}/{year}/{month}/{day}/{slug}/atom',
      format: 'atom',
    },
    { key: 'tag', main: '{scheme}://{host}/rss/tags/{tag}', format: 'rss' },
    { key: 'tag', main: '{scheme}://{host}/atom/tags/{tag}', format: 'atom' },
    // A user feed with a `token` query is the same feed signed for one reader.
    { key: 'user', main: 'https://blog.hu/user/{userId}/rss' },
  ],
  {
    hosts: { tenants: hosts.tenants },
    checks: { year: yearRegex, month: twoDigitsRegex, day: twoDigitsRegex, userId: digitsRegex },
  },
)

export const blogHu = {
  hosts,
  feeds,
} satisfies Platform
