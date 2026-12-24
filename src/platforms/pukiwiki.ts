import { pukiwiki as feeds } from '../tables/feeds/pukiwiki.js'
import { pukiwiki as pages } from '../tables/pages/pukiwiki.js'
import { definePlatform } from '../utils/platforms.js'

export const pukiwiki = definePlatform({
  feeds,
  pages,
})
