import { mediawiki as feeds } from '../tables/feeds/mediawiki.js'
import { mediawiki as pages } from '../tables/pages/mediawiki.js'
import { definePlatform } from '../utils/platforms.js'

export const mediawiki = definePlatform({
  feeds,
  pages,
})
