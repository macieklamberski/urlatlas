import { ausha as feeds } from '../tables/feeds/ausha.js'
import { hosts, ausha as pages } from '../tables/pages/ausha.js'
import { definePlatform } from '../utils/platforms.js'

export const ausha = definePlatform({
  hosts,
  feeds,
  pages,
})
