import { hubspot as feeds } from '../feeds/hubspot.js'
import { hosts, hubspot as pages } from '../pages/hubspot.js'
import { definePlatform } from '../utils/platforms.js'

export const hubspot = definePlatform({
  hosts,
  feeds,
  pages,
})
