import { hautetfort as feeds } from '../tables/feeds/hautetfort.js'
import { hosts, hautetfort as pages } from '../tables/pages/hautetfort.js'
import { definePlatform } from '../utils/platforms.js'

export const hautetfort = definePlatform({
  hosts,
  feeds,
  pages,
})
