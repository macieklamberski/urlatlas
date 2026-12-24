import { jugem as feeds } from '../tables/feeds/jugem.js'
import { hosts, jugem as pages } from '../tables/pages/jugem.js'
import { definePlatform } from '../utils/platforms.js'

export const jugem = definePlatform({
  hosts,
  feeds,
  pages,
})
