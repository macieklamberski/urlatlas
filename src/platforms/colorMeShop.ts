import { colorMeShop as feeds } from '../tables/feeds/colorMeShop.js'
import { hosts, colorMeShop as pages } from '../tables/pages/colorMeShop.js'
import { definePlatform } from '../utils/platforms.js'

export const colorMeShop = definePlatform({
  hosts,
  feeds,
  pages,
})
