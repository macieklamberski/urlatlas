import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['edlio.com'] }

// A news category id and a class id are digits.
const checks = { categoryId: digitsRegex, classId: digitsRegex }

// A school on its own domain is known only by its marker, so its feeds are built here but claimed
// only on an edlio.com school.
const feeds = feedRows([
  { key: 'news', main: '{scheme}://{host}/apps/news/rss' },
  { key: 'news-category', main: '{scheme}://{host}/apps/news/rss?categoryid={categoryId}' },
  {
    key: 'assignments',
    main: '{scheme}://{host}/apps/classes/assignment_rss.jsp?classREC_ID={classId}',
  },
  // A school's pages link these feeds on its own domain, so they are read under its root.
  { key: 'news-category', main: '{scheme}://{host}/apps/news/rss?categoryid={categoryId}' },
  {
    key: 'assignments',
    main: '{scheme}://{host}/apps/classes/assignment_rss.jsp?classREC_ID={classId}',
  },
])

// A school runs on its own domain, and a class page names the class.
const pages = pageRows([{ key: 'class', main: '{scheme}://{host}/apps/classes/{classId}{/tail*}' }])

export const edlio = definePlatform({
  hosts,
  feeds: defineFeedUrls('edlio', feeds, {
    hosts,
    checks,
    lenient: { tenantWww: true },
  }),
  pages: definePageUrls(pages, {
    hosts,
    checks,
    lenient: { textCase: true, tenantWww: true },
  }),
})
