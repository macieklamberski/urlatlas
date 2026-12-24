import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/prose.js'

const feeds = feedRows([
  {
    key: 'discovery',
    main: '{scheme}://prose.sh/rss',
    aliases: ['{scheme}://prose.sh/rss.atom'],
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
])

export const prose = defineFeedUrls('prose', feeds, {
  hosts,
  isWwwTenant: true,
  lenient: { trailingSlash: true },
})
