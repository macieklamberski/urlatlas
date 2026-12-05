import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { alphanumericRegex } from '../utils/urls.js'

const hosts = { tenant: ['castos.com'] }

// A feed id is letters and digits.
const checks = { feedId: alphanumericRegex }

const feeds = feedRows([
  {
    key: 'podcast',
    main: 'https://feeds.castos.com/{feedId}',
    aliases: [
      // The show site redirects /feed to its feeds.castos.com URL.
      '{scheme}://{host}/feed',
    ],
  },
])

const pages = pageRows([{ key: 'show', main: '{scheme}://{slug}.{domain}{/tail*}' }])

export const castos = definePlatform({
  hosts,
  feeds: defineFeedUrls('castos', feeds, { hosts, checks, lenient: { trailingSlash: true } }),
  pages: definePageUrls(pages, { hosts, checks }),
})
