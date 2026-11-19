import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'

const hosts = { exact: ['tildes.net', 'www.tildes.net'] }

// Tildes' feed views honour the ?tag= query (forces order=NEW server-side).
const feeds = defineFeedUrls('tildes', [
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

export const tildes = {
  hosts,
  feeds,
} satisfies Platform
