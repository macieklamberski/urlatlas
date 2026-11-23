import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { tenants: ['pika.page'] }

const feeds = [
  {
    key: 'posts',
    main: '{scheme}://{host}/posts_feed',
    format: 'atom',
    aliases: ['{scheme}://{host}/posts_feed.atom', '{scheme}://{host}/feed'],
  },
  { key: 'posts', main: '{scheme}://{host}/posts_feed.rss', format: 'rss' },
  {
    key: 'tag',
    main: '{scheme}://{host}/tag/{tag}/feed',
    format: 'atom',
    aliases: ['{scheme}://{host}/tag/{tag}/feed.atom'],
  },
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}/feed.rss', format: 'rss' },
] as const

const pages = [
  { key: 'tag', main: '{scheme}://{host}/tag/{tag}/{*}' },
  { key: 'blog', main: '{scheme}://{host}/{*}' },
] as const

export const pika = {
  hosts,
  feeds: defineFeedUrls('pika', feeds, { hosts }),
  pages: defineUrls(pages, { hosts, isFallThrough: true }),
} satisfies Platform
