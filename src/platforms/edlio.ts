import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['edlio.com'] }

// A school on its own domain is known only by its marker, so its feeds are built here but claimed
// only on an edlio.com school.
const feeds = defineFeedUrls(
  'edlio',
  [
    { key: 'news', main: '{scheme}://{host}/apps/news/rss' },
    { key: 'news-category', main: '{scheme}://{host}/apps/news/rss?categoryid={categoryId}' },
    {
      key: 'assignments',
      main: '{scheme}://{host}/apps/classes/assignment_rss.jsp?classREC_ID={classId}',
    },
  ],
  // A news category id and a class id are digits.
  {
    hosts: { tenants: hosts.tenants },
    checks: { categoryId: digitsRegex, classId: digitsRegex },
  },
)

export const edlio = {
  hosts,
  feeds,
} satisfies Platform
