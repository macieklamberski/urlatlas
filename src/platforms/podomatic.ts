import { podomatic as feeds } from '../feeds/podomatic.js'
import { hosts, podomatic as pages } from '../pages/podomatic.js'
import { definePlatform } from '../utils/platforms.js'

export const podomatic = definePlatform({
  hosts,
  feeds,
  pages,
})
