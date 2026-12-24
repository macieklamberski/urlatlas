import { yeswiki as feeds } from '../tables/feeds/yeswiki.js'
import { yeswiki as pages } from '../tables/pages/yeswiki.js'
import { definePlatform } from '../utils/platforms.js'

export const yeswiki = definePlatform({
  feeds,
  pages,
})
