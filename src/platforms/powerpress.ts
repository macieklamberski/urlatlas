import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { definePlatform } from '../utils/platforms.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site of any domain is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'podcast', main: '{scheme}://{host}{/base*}/feed/podcast/' }])

// Each episode's play-in-new-window link opens `/?powerpress_pinw={episode}` in the site's folder.
const pages = pageRows([
  { key: 'player', main: '{scheme}://{host}{/base*}?powerpress_pinw={episode}' },
])

export const powerpressFeeds = defineFeedUrls('powerpress', feeds, {
  lenient: { trailingSlash: true },
})

export const powerpressPages = definePageUrls(pages)

export const powerpress = definePlatform({
  feeds: powerpressFeeds,
  pages: powerpressPages,
})
