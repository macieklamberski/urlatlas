import { hautetfort as feeds } from '../feeds/hautetfort.js'
import { hosts, hautetfort as pages } from '../pages/hautetfort.js'
import { definePlatform } from '../utils/platforms.js'

export const hautetfort = definePlatform({
  hosts,
  feeds,
  pages,
})
