import { niconico as feeds } from '../tables/feeds/niconico.js'
import { hosts, niconico as pages } from '../tables/pages/niconico.js'
import { definePlatform } from '../utils/platforms.js'

export const niconico = definePlatform({
  hosts,
  feeds,
  pages,
})
