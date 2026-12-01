import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// NetCrew CMS runs on each site's own domain and is known only by its page marker, so the table
// only builds. The list id names the format, `10` for RSS 1.0 and `20` for RSS 2.0, and an install
// serves one of the two, so both are spellings of one feed.
const feeds = feedRows([
  {
    key: 'updates',
    main: '{scheme}://{host}/rss/10/list1.xml',
    aliases: ['{scheme}://{host}/rss/20/list1.xml'],
  },
])

// Section feeds are named by internal ids the page URL does not carry, so only the home page is
// read. A section page links its own feed.
const pages = pageRows([
  { key: 'home', main: '{scheme}://{host}/index.html' },
  { key: 'home', main: '{scheme}://{host}' },
  // Every template loads its search script and its styles from `/ssi/` at the site root.
  { key: 'script', main: '{scheme}://{host}/ssi/js/search-trend.js' },
  { key: 'stylesheet', main: '{scheme}://{host}/ssi/css{/tail*}' },
])

export const netcrewFeeds = defineFeedUrls('netcrew', feeds)

export const netcrewPages = definePageUrls(pages)

export const netcrew = definePlatform({
  feeds: netcrewFeeds,
  pages: netcrewPages,
})
