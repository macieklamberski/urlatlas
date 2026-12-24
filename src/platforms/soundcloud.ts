import { soundcloud as feeds } from '../tables/feeds/soundcloud.js'
import { hosts, soundcloud as pages } from '../tables/pages/soundcloud.js'
import { definePlatform } from '../utils/platforms.js'

export const soundcloud = definePlatform({
  hosts,
  feeds,
  pages,
})
