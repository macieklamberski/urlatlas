import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site runs on its own domain, under its base path, and is known only by its marker, so its
// feed is built here but not claimed.
const feeds = feedRows([{ key: 'site', main: '{scheme}://{host}{/base*}/rss.xml' }])

const pages = pageRows([{ key: 'site', main: '{scheme}://{host}{/base*}{/tail*}' }])

export const drupalFeeds = defineFeedUrls('drupal', feeds)

export const drupalPages = definePageUrls(pages)

export const drupal = definePlatform({
  feeds: drupalFeeds,
  pages: drupalPages,
})
