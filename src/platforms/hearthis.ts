import { hearthis as feeds } from '../feeds/hearthis.js'
import { hosts, hearthis as pages } from '../pages/hearthis.js'
import { definePlatform } from '../utils/platforms.js'

export const hearthis = definePlatform({
  hosts,
  feeds,
  pages,
})
