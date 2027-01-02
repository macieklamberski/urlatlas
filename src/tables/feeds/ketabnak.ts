import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { hosts } from '../pages/ketabnak.js'

const feeds = feedRows([
  {
    key: 'category',
    main: '{scheme}://www.ketabnak.com/rss?subcat={categoryId}',
    // An older address of the same category, which answers 404.
    aliases: ['{scheme}://www.ketabnak.com/rss/index.php?subcat={categoryId}'],
  },
  { key: 'books', main: '{scheme}://www.ketabnak.com/rss' },
])

export const ketabnak = defineFeedUrls('ketabnak', feeds, {
  hosts,
  lenient: { trailingSlash: true },
})
