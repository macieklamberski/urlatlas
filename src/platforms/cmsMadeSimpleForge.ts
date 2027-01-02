import { cmsMadeSimpleForge as feeds } from '../tables/feeds/cmsMadeSimpleForge.js'
import { hosts, cmsMadeSimpleForge as pages } from '../tables/pages/cmsMadeSimpleForge.js'
import { definePlatform } from '../utils/platforms.js'

export const cmsMadeSimpleForge = definePlatform({
  hosts,
  feeds,
  pages,
})
