import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.hu', 'www.blog.hu'], tenant: ['blog.hu'] }

// A post path is dated: a four-digit year, then a two-digit month and day.
const yearRegex = /^\d{4}$/
const twoDigitsRegex = /^\d{2}$/

const checks = {
  year: yearRegex,
  month: twoDigitsRegex,
  day: twoDigitsRegex,
  userId: digitsRegex,
}

// Blogs serve `/rss`, `/comments/rss`, `/comments/comments/rss` and `/comments/comments/rss2` with
// the items of the `rss2` feeds their pages link.
const feeds = feedRows([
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
])

// A user's page sits on the apex. A post page of a blog is dated, /{year}/{month}/{day}/{slug},
// and a tag page lists the posts with one tag.
const pages = pageRows([
  { key: 'user', main: 'https://blog.hu/user/{userId}{/tail*}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}/{year}/{month}/{day}/{slug}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}/tags/{tag}' },
  { key: 'blog', main: '{scheme}://{blog}.{domain}{/tail*}' },
])

export const blogHu = definePlatform({
  hosts,
  feeds: defineFeedUrls('blog-hu', feeds, {
    hosts: { tenant: hosts.tenant },
    checks,
    lenient: { tenantWww: true, trailingSlash: true },
  }),
  pages: definePageUrls(pages, {
    hosts: { tenant: hosts.tenant },
    checks,
    lenient: { textCase: true, trailingSlash: true },
  }),
})
