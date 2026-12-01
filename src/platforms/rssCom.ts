import { isLocale } from 'trousse'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

const hosts = { exact: ['rss.com', 'www.rss.com'] }

const feeds = feedRows([{ key: 'podcast', main: 'https://media.rss.com/{show}/feed.xml' }])

// A page also sits under a locale, as /es/podcasts/ and /it/podcasts/.
const pages = pageRows([
  { key: 'podcast', main: 'https://rss.com/podcasts/{show}{/tail*}' },
  {
    key: 'podcast',
    main: 'https://rss.com/{locale}/podcasts/{show}{/tail*}',
    checks: { locale: isLocale },
  },
])

export const rssComFeeds = defineFeedUrls('rss-com', feeds)

export const rssComPages = definePageUrls(pages)

export const rssCom = definePlatform({
  hosts,
  feeds: rssComFeeds,
  pages: rssComPages,
})
