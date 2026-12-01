import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['geoblog.pl'] }

const checks = { tripId: digitsRegex }

const feeds = feedRows([{ key: 'trip', main: '{scheme}://{host}/podroz/rss/{tripId}.xml' }])

// A trip page and an entry page each carry their id behind the route, under any slug.
const pages = pageRows([
  { key: 'trip', main: '{scheme}://{host}/podroz/{tripId}{/tail*}' },
  {
    key: 'entry',
    main: '{scheme}://{host}/wpis/{entryId}{/tail*}',
    checks: { entryId: digitsRegex },
  },
])

export const geoblog = definePlatform({
  hosts,
  feeds: defineFeedUrls('geoblog', feeds, { hosts, checks }),
  pages: definePageUrls(pages, { hosts, checks, lenient: { fixedCase: true } }),
})
