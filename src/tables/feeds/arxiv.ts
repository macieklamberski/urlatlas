import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { checks, hosts } from '../pages/arxiv.js'

// Categories are joined with a `+`, as `cs.AI+q-bio.NC`. An old link still carries `mirror` and
// `version`, which change nothing.
const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://rss.arxiv.org/rss/{category}',
    aliases: ['{scheme}://export.arxiv.org/rss/{category}', '{scheme}://arxiv.org/rss/{category}'],
    format: 'rss',
  },
  { key: 'category', main: '{scheme}://rss.arxiv.org/atom/{category}', format: 'atom' },
  {
    key: 'author',
    main: '{scheme}://arxiv.org/a/{authorId}.atom',
    aliases: ['{scheme}://arxiv.org/a/{authorId}.atom2'],
    format: 'atom',
  },
])

export const arxiv = defineFeedUrls('arxiv', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
  isQueryKept: false,
})
