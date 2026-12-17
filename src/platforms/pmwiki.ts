import { pmwiki as feeds } from '../feeds/pmwiki.js'
import { pmwiki as pages } from '../pages/pmwiki.js'
import { definePlatform } from '../utils/platforms.js'

export const pmwiki = definePlatform({
  feeds,
  pages,
})
