import { huffduffer as feeds } from '../tables/feeds/huffduffer.js'
import { hosts, huffduffer as pages } from '../tables/pages/huffduffer.js'
import { definePlatform } from '../utils/platforms.js'

export const huffduffer = definePlatform({
  hosts,
  feeds,
  pages,
})
