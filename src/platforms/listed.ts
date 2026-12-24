import { listed as feeds } from '../tables/feeds/listed.js'
import { hosts, listed as pages } from '../tables/pages/listed.js'
import { definePlatform } from '../utils/platforms.js'

export const listed = definePlatform({
  hosts,
  feeds,
  pages,
})
