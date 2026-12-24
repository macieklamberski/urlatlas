import { phpbb as phpbbFeeds, phpbbLegacy as phpbbLegacyFeeds } from '../tables/feeds/phpbb.js'
import { phpbbLegacy as phpbbLegacyPages, phpbb as phpbbPages } from '../tables/pages/phpbb.js'
import { definePlatform } from '../utils/platforms.js'

export const phpbb = definePlatform({
  feeds: phpbbFeeds,
  pages: phpbbPages,
})

export const phpbbLegacy = definePlatform({
  feeds: phpbbLegacyFeeds,
  pages: phpbbLegacyPages,
})
