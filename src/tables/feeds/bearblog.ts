import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/bearblog.js'

const feeds = feedRows([
  { key: 'discover', main: '{scheme}://bearblog.dev/discover/feed/', format: 'atom' },
  {
    key: 'discover',
    main: '{scheme}://bearblog.dev/discover/feed/?type=rss',
    format: 'rss',
  },
  // Removal candidate: a feed of one setting the reader picks.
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
  // Removal candidate: a feed of one setting the reader picks.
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
])

export const bearblog = defineFeedUrls('bearblog', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
