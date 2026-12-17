import { ausha as feeds } from '../feeds/ausha.js'
import { hosts, ausha as pages } from '../pages/ausha.js'
import { definePlatform } from '../utils/platforms.js'

export const ausha = definePlatform({
  hosts,
  feeds,
  pages,
})
