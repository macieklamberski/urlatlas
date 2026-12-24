import { podomatic as feeds } from '../tables/feeds/podomatic.js'
import { hosts, podomatic as pages } from '../tables/pages/podomatic.js'
import { definePlatform } from '../utils/platforms.js'

export const podomatic = definePlatform({
  hosts,
  feeds,
  pages,
})
