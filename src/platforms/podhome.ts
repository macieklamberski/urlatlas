import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { hexOrHyphenRegex } from '../utils/urls.js'

const hosts = { exact: ['serve.podhome.fm'] }

// A feed id is a GUID's characters, so `xslsheet`, the stylesheet every feed links under /rss/, is
// no feed.
const checks = { feedId: hexOrHyphenRegex }

const feeds = feedRows([{ key: 'podcast', main: 'https://serve.podhome.fm/rss/{feedId}' }])

const pages = pageRows([])

export const podhome = definePlatform({
  hosts,
  feeds: defineFeedUrls('podhome', feeds, { checks, lenient: { textCase: true } }),
  pages: definePageUrls(pages, { checks }),
})
