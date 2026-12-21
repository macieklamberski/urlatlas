import { checks, hosts } from '../pages/edlio.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { feedRows } from '../utils/rows.js'

// A school on its own domain is known only by its marker, so its feeds are built here but claimed
// only on an edlio.com school.
const feeds = feedRows([
  // Removal candidate: a feed of one setting the reader picks.
  { key: 'news-category', main: '{scheme}://{host}/apps/news/rss?categoryid={categoryId}' },
  { key: 'news', main: '{scheme}://{host}/apps/news/rss' },
  {
    key: 'assignments',
    main: '{scheme}://{host}/apps/classes/assignment_rss.jsp?classREC_ID={classId}',
  },
])

export const edlio = defineFeedUrls('edlio', feeds, {
  hosts,
  checks,
  lenient: { tenantWww: true },
})
