import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { defineUrls } from '../utils/tables.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenants: ['edlio.com'] }

// A news category id and a class id are digits.
const checks = { categoryId: digitsRegex, classId: digitsRegex }

// A school on its own domain is known only by its marker, so its feeds are built here but claimed
// only on an edlio.com school.
const feeds = [
  { key: 'news', main: '{scheme}://{host}/apps/news/rss' },
  { key: 'news-category', main: '{scheme}://{host}/apps/news/rss?categoryid={categoryId}' },
  {
    key: 'assignments',
    main: '{scheme}://{host}/apps/classes/assignment_rss.jsp?classREC_ID={classId}',
  },
] as const

const pages = [] as const

export const edlio = {
  hosts,
  feeds: defineFeedUrls('edlio', feeds, { hosts, checks }),
  pages: defineUrls(pages, { hosts, checks }),
} satisfies Platform
