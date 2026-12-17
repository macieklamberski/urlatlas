import { colorMeShop as feeds } from '../feeds/colorMeShop.js'
import { hosts, colorMeShop as pages } from '../pages/colorMeShop.js'
import { definePlatform } from '../utils/platforms.js'

export const colorMeShop = definePlatform({
  hosts,
  feeds,
  pages,
})
