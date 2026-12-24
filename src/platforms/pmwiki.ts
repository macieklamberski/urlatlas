import { pmwiki as feeds } from '../tables/feeds/pmwiki.js'
import { pmwiki as pages } from '../tables/pages/pmwiki.js'
import { definePlatform } from '../utils/platforms.js'

export const pmwiki = definePlatform({
  feeds,
  pages,
})
