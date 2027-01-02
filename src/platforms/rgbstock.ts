import { rgbstock as feeds } from '../tables/feeds/rgbstock.js'
import { hosts, rgbstock as pages } from '../tables/pages/rgbstock.js'
import { definePlatform } from '../utils/platforms.js'

export const rgbstock = definePlatform({
  hosts,
  feeds,
  pages,
})
