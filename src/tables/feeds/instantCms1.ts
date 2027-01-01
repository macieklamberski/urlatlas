import { defineFeedUrls } from '../../utils/feeds.js'
import { feedRows } from '../../utils/rows.js'
import { digitsRegex } from '../../utils/urls.js'
import { sectionRegex } from '../pages/instantCms1.js'

// The parts of a site that split into categories, `content` among them.
const categorySectionRegex = /^(?:blogs|board|catalog|content|forum|maps)$/

// A site runs on its own domain and is known only by its markup, so its feeds are built here but
// not claimed. Version 2 of the software serves its feeds under other URLs.
const feeds = feedRows([
  {
    key: 'item-comments',
    main: '{scheme}://{host}/rss/comments/boarditem-{adId}/feed.rss',
  },
  // The comments of one item, named by its kind and number, as `article-12` or `photo-3`.
  {
    key: 'item-comments',
    main: '{scheme}://{host}/rss/comments/{itemKind}-{itemId}/feed.rss',
  },
  { key: 'articles', main: '{scheme}://{host}/rss/content/all/feed.rss' },
  {
    key: 'section',
    main: '{scheme}://{host}/rss/{section}/all/feed.rss',
    checks: { section: sectionRegex },
  },
  {
    key: 'category',
    main: '{scheme}://{host}/rss/{section}/{categoryId}/feed.rss',
    checks: { section: categorySectionRegex },
  },
])

export const instantCms1 = defineFeedUrls('instant-cms-1', feeds, {
  checks: { adId: digitsRegex, itemId: digitsRegex, categoryId: digitsRegex },
})
