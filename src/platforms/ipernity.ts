import { ipernity as feeds } from '../tables/feeds/ipernity.js'
import { hosts, ipernity as pages } from '../tables/pages/ipernity.js'
import { definePlatform } from '../utils/platforms.js'

export const ipernity = definePlatform({
  hosts,
  feeds,
  pages,
})
