import { zencast as feeds } from '../tables/feeds/zencast.js'
import { hosts, zencast as pages } from '../tables/pages/zencast.js'
import { definePlatform } from '../utils/platforms.js'

export const zencast = definePlatform({
  hosts,
  feeds,
  pages,
})
