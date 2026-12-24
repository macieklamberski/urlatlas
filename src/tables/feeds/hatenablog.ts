import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/hatenablog.js'

const feeds = feedRows([
  { key: 'posts', main: '{scheme}://{host}/rss', format: 'rss' },
  { key: 'posts', main: '{scheme}://{host}/feed', format: 'atom' },
  {
    key: 'category',
    main: '{scheme}://{host}/rss/category/{category}',
    format: 'rss',
  },
  {
    key: 'category',
    main: '{scheme}://{host}/feed/category/{category}',
    format: 'atom',
  },
  { key: 'author', main: '{scheme}://{host}/rss/author/{author}', format: 'rss' },
  { key: 'author', main: '{scheme}://{host}/feed/author/{author}', format: 'atom' },
])

export const hatenablog = defineFeedUrls('hatenablog', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
