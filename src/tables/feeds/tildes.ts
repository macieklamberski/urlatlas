import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'

// Tildes' feed views honour the ?tag= query (forces order=NEW server-side).
const feeds = feedRows([
  {
    key: 'group-tag',
    main: '{scheme}://tildes.net/~{group}/topics.rss?tag={tag}',
    format: 'rss',
  },
  {
    key: 'group-tag',
    main: '{scheme}://tildes.net/~{group}/topics.atom?tag={tag}',
    format: 'atom',
  },
  { key: 'group', main: '{scheme}://tildes.net/~{group}/topics.rss', format: 'rss' },
  { key: 'group', main: '{scheme}://tildes.net/~{group}/topics.atom', format: 'atom' },
  { key: 'tag', main: '{scheme}://tildes.net/topics.rss?tag={tag}', format: 'rss' },
  { key: 'tag', main: '{scheme}://tildes.net/topics.atom?tag={tag}', format: 'atom' },
  { key: 'topics', main: '{scheme}://tildes.net/topics.rss', format: 'rss' },
  { key: 'topics', main: '{scheme}://tildes.net/topics.atom', format: 'atom' },
])

export const tildes = defineFeedUrls('tildes', feeds)
