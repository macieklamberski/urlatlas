import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['prose.sh'] }

const feeds = [
  {
    key: 'discovery',
    main: 'https://prose.sh/rss',
    aliases: ['https://prose.sh/rss.atom'],
  },
  {
    key: 'tag',
    main: '{scheme}://{host}/rss?tag={tag}',
    aliases: [
      '{scheme}://{host}/atom?tag={tag}',
      '{scheme}://{host}/rss.xml?tag={tag}',
      '{scheme}://{host}/feed.xml?tag={tag}',
      '{scheme}://{host}/atom.xml?tag={tag}',
    ],
  },
  {
    key: 'blog',
    main: '{scheme}://{host}/rss',
    aliases: [
      '{scheme}://{host}/atom',
      '{scheme}://{host}/rss.xml',
      '{scheme}://{host}/feed.xml',
      '{scheme}://{host}/atom.xml',
    ],
  },
] as const

// The apex lists the posts of every blog. A blog narrows its posts to a tag by the `tag` query.
const pages = [
  { key: 'home', main: 'https://prose.sh/{*}' },
  { key: 'tag', main: '{scheme}://{host}/{*}?tag={tag}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
] as const

export const prose = {
  hosts,
  feeds: defineFeedUrls('prose', feeds, { hosts, isWwwTenant: true }),
  pages: defineUrls(pages, {
    hosts,
    isWwwTenant: true,
    isFallThrough: true,
  }),
} satisfies Platform
