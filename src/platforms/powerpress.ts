import type { Platform } from '../types.js'
import { defineFeedUrls } from '../utils/feeds.js'
import { definePageUrls } from '../utils/pages.js'
import { feedRows, pageRows } from '../utils/rows.js'

// A site of any domain is known only by its marker, so its feed is built here but not claimed.
const feeds = feedRows([{ key: 'podcast', main: '{root}/feed/podcast/' }])

// Each episode's play-in-new-window link opens `{root}/?powerpress_pinw={episode}` under the site
// root.
const pages = pageRows([{ key: 'player', main: '{root}?powerpress_pinw={episode}' }])

export const powerpress = {
  feeds: defineFeedUrls('powerpress', feeds),
  pages: definePageUrls(pages),
} satisfies Platform
