import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { defineUrls } from '../utils/tables.js'

const hosts = { exact: ['tildes.net', 'www.tildes.net'] }

// Tildes' feed views honour the ?tag= query (forces order=NEW server-side).
const feeds = feedRows([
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
])

// A group's topics and the topics of every group each narrow to a tag by the `tag` query.
const pages = pageRows([
  { key: 'group', main: 'https://tildes.net/~{group}/{*}?tag={tag}' },
  { key: 'group', main: 'https://tildes.net/~{group}/{*}' },
  { key: 'home', main: 'https://tildes.net/{*}?tag={tag}' },
  { key: 'home', main: 'https://tildes.net/{*}' },
])

export const tildes = {
  hosts,
  feeds: defineFeedUrls('tildes', feeds),
  pages: defineUrls(pages, { isFallThrough: true }),
} satisfies Platform
