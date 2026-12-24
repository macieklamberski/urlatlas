import { definePageUrls } from '../../utils/pages.js'
import { urlRows } from '../../utils/rows.js'
import { positiveIntegerRegex } from '../../utils/urls.js'

export const hosts = { tenant: ['mybigcommerce.com'] }

// A category id is a number above zero: rss.php answers a made-up one with an empty feed.
export const checks = { categoryId: positiveIntegerRegex }

// A store runs on its own domain, and its search page names the query.
const pages = urlRows([
  { key: 'search', main: '{scheme}://{host}/search.php?search_query={query}' },
])

export const bigcommerce = definePageUrls(pages, {
  hosts,
  checks,
  lenient: { textCase: true, tenantWww: true },
})
