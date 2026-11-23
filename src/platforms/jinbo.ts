import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex, dotlessRegex } from '../utils/urls.js'

const hosts = { exact: ['blog.jinbo.net'] }

// A page is read on the host as listed, never with `www` in front of it.
const isListedHost = (value: string): boolean => {
  return hosts.exact.includes(value)
}

const checks = { host: isListedHost }

const feeds = feedRows([
  {
    key: 'category',
    main: 'https://blog.jinbo.net/{username}/rss/category/{categoryId}',
    format: 'rss',
  },
  {
    key: 'category',
    main: 'https://blog.jinbo.net/{username}/atom/category/{categoryId}',
    format: 'atom',
  },
  // The tag feed exists only as Atom: the RSS spelling answers 404.
  { key: 'tag', main: 'https://blog.jinbo.net/{username}/atom/tag/{tag}', format: 'atom' },
  { key: 'posts', main: 'https://blog.jinbo.net/{username}/rss', format: 'rss' },
  { key: 'posts', main: 'https://blog.jinbo.net/{username}/atom', format: 'atom' },
  { key: 'responses', main: 'https://blog.jinbo.net/{username}/rss/response', format: 'rss' },
  {
    key: 'responses',
    main: 'https://blog.jinbo.net/{username}/atom/response',
    format: 'atom',
  },
  {
    key: 'post-responses',
    main: 'https://blog.jinbo.net/{username}/rss/response/{postId}',
    format: 'rss',
  },
  {
    key: 'post-responses',
    main: 'https://blog.jinbo.net/{username}/atom/response/{postId}',
    format: 'atom',
  },
  { key: 'comments', main: 'https://blog.jinbo.net/{username}/rss/comment', format: 'rss' },
  { key: 'comments', main: 'https://blog.jinbo.net/{username}/atom/comment', format: 'atom' },
  {
    key: 'trackbacks',
    main: 'https://blog.jinbo.net/{username}/rss/trackback',
    format: 'rss',
  },
  {
    key: 'trackbacks',
    main: 'https://blog.jinbo.net/{username}/atom/trackback',
    format: 'atom',
  },
  { key: 'lines', main: 'https://blog.jinbo.net/{username}/rss/line', format: 'rss' },
  { key: 'lines', main: 'https://blog.jinbo.net/{username}/atom/line', format: 'atom' },
])

// A dotted first segment, as favicon.ico, is a file at the root. A post page is
// /{username}/{postId}. A category named by text answers an empty feed under another category's
// title, so only a numbered one is a category page.
const pages = pageRows([
  {
    key: 'category',
    main: '{scheme}://{host}/{username}/category/{categoryId}/{*}',
    checks: { username: dotlessRegex, categoryId: digitsRegex },
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/{username}/tag/{tag}/{*}',
    checks: { username: dotlessRegex },
  },
  {
    key: 'post',
    main: '{scheme}://{host}/{username}/{postId}/{*}',
    checks: { username: dotlessRegex, postId: digitsRegex },
  },
  { key: 'blog', main: '{scheme}://{host}/{username}/{*}', checks: { username: dotlessRegex } },
])

export const jinbo = {
  hosts,
  feeds: defineFeedUrls('jinbo', feeds, { checks }),
  pages: defineUrls(pages, { hosts, checks, isFallThrough: true }),
} satisfies Platform
