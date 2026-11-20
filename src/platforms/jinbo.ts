import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['blog.jinbo.net'] }

const feeds = [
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
] as const

const pages = [] as const

export const jinbo = {
  hosts,
  feeds: defineFeedUrls('jinbo', feeds),
  pages: defineUrls(pages),
} satisfies Platform
