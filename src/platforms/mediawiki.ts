import { mediawiki as feeds } from '../feeds/mediawiki.js'
import { mediawiki as pages } from '../pages/mediawiki.js'
import { definePlatform } from '../utils/platforms.js'

export const mediawiki = definePlatform({
  feeds,
  pages,
})
