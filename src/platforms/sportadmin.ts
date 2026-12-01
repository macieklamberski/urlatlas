import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

const hosts = { tenant: ['web.sportadmin.se'] }

// The app and the web layout.
const layoutRegex = /^(?:app|web)$/i

const checks = { sectionId: digitsRegex }

const feeds = feedRows([
  { key: 'team', main: '{scheme}://{host}/rss/?SID={sectionId}' },
  { key: 'news', main: '{scheme}://{host}/rss/' },
])

// The link to a page's other layout names its section. The new template keeps the section in the
// url on any path, and its home page is the root.
const pages = pageRows([
  {
    key: 'layout',
    main: '{scheme}://{host}/?SID={sectionId}&platform={layout}',
    checks: { layout: layoutRegex },
  },
  { key: 'section', main: '{scheme}://{host}{/tail*}?SID={sectionId}' },
  { key: 'home', main: '{scheme}://{host}' },
  { key: 'club', main: '{scheme}://{host}{/tail*}' },
])

export const sportadminFeeds = defineFeedUrls('sportadmin', feeds, {
  hosts,
  checks,
  lenient: { trailingSlash: true },
})

export const sportadminPages = definePageUrls(pages, { hosts, checks })

export const sportadmin = definePlatform({
  hosts,
  feeds: sportadminFeeds,
  pages: sportadminPages,
})
