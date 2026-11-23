import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['bearblog.dev'] }

const feeds = [
  { key: 'discover', main: 'https://bearblog.dev/discover/feed/', format: 'atom' },
  {
    key: 'discover',
    main: 'https://bearblog.dev/discover/feed/?type=rss',
    format: 'rss',
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/feed/?q={tag}',
    format: 'atom',
    aliases: [
      // A tag feed answers under these paths of the posts feed too, which the page does not link.
      '{scheme}://{host}/atom/?q={tag}',
      '{scheme}://{host}/atom.xml?q={tag}',
      '{scheme}://{host}/feed.xml?q={tag}',
      '{scheme}://{host}/index.xml?q={tag}',
    ],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/feed/?type=rss&q={tag}',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss/?q={tag}', '{scheme}://{host}/rss.xml?q={tag}'],
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/feed/',
    format: 'atom',
    aliases: [
      // Every blog serves the same two feeds under these paths too, which the page does not link.
      '{scheme}://{host}/atom/',
      '{scheme}://{host}/atom.xml',
      '{scheme}://{host}/feed.xml',
      '{scheme}://{host}/index.xml',
    ],
  },
  {
    key: 'posts',
    main: '{scheme}://{host}/feed/?type=rss',
    format: 'rss',
    aliases: ['{scheme}://{host}/rss/', '{scheme}://{host}/rss.xml'],
  },
] as const

// The apex shows the trending posts of every blog. A blog narrows its posts to a tag by `q`.
const pages = [
  { key: 'discover', main: 'https://bearblog.dev/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}?q={tag}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
] as const

export const bearblog = {
  hosts,
  feeds: defineFeedUrls('bearblog', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
