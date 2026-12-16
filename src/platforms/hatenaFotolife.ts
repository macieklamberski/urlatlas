import { hatenaFotolife as feeds } from '../feeds/hatenaFotolife.js'
import { hosts, hatenaFotolife as pages } from '../pages/hatenaFotolife.js'
import { definePlatform } from '../utils/platforms.js'

export const hatenaFotolife = definePlatform({
  hosts,
  feeds,
  pages,
})
