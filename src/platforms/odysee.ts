import { odysee as feeds } from '../tables/feeds/odysee.js'
import { hosts, odysee as pages } from '../tables/pages/odysee.js'
import { definePlatform } from '../utils/platforms.js'

export const odysee = definePlatform({
  hosts,
  feeds,
  pages,
})
