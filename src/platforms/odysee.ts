import { odysee as feeds } from '../feeds/odysee.js'
import { hosts, odysee as pages } from '../pages/odysee.js'
import { definePlatform } from '../utils/platforms.js'

export const odysee = definePlatform({
  hosts,
  feeds,
  pages,
})
