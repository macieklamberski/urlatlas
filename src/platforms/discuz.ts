import { discuz as discuzFeeds, discuzLegacy as discuzLegacyFeeds } from '../tables/feeds/discuz.js'
import { discuzLegacy as discuzLegacyPages, discuz as discuzPages } from '../tables/pages/discuz.js'
import { definePlatform } from '../utils/platforms.js'

export const discuz = definePlatform({
  feeds: discuzFeeds,
  pages: discuzPages,
})

export const discuzLegacy = definePlatform({
  feeds: discuzLegacyFeeds,
  pages: discuzLegacyPages,
})
