import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['tildes.net', 'www.tildes.net'] }

// Tildes' feed views honour the ?tag= query (forces order=NEW server-side).
const feeds = [
  {
    key: 'group-tag',
    main: 'https://tildes.net/~{group}/topics.rss?tag={tag}',
    format: 'rss',
  },
  {
    key: 'group-tag',
    main: 'https://tildes.net/~{group}/topics.atom?tag={tag}',
    format: 'atom',
  },
  { key: 'group', main: 'https://tildes.net/~{group}/topics.rss', format: 'rss' },
  { key: 'group', main: 'https://tildes.net/~{group}/topics.atom', format: 'atom' },
  { key: 'tag', main: 'https://tildes.net/topics.rss?tag={tag}', format: 'rss' },
  { key: 'tag', main: 'https://tildes.net/topics.atom?tag={tag}', format: 'atom' },
  { key: 'topics', main: 'https://tildes.net/topics.rss', format: 'rss' },
  { key: 'topics', main: 'https://tildes.net/topics.atom', format: 'atom' },
] as const

const pages = [] as const

export const tildes = {
  hosts,
  feeds: defineFeedUrls('tildes', feeds),
  pages: defineUrls(pages),
} satisfies Platform
