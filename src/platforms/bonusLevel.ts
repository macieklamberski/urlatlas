import { bonusLevel as feeds } from '../tables/feeds/bonusLevel.js'
import { hosts, bonusLevel as pages } from '../tables/pages/bonusLevel.js'
import { definePlatform } from '../utils/platforms.js'

export const bonusLevel = definePlatform({
  hosts,
  feeds,
  pages,
})
