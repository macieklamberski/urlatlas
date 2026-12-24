import { hatenaAntenna as feeds } from '../tables/feeds/hatenaAntenna.js'
import { hosts, hatenaAntenna as pages } from '../tables/pages/hatenaAntenna.js'
import { definePlatform } from '../utils/platforms.js'

export const hatenaAntenna = definePlatform({
  hosts,
  feeds,
  pages,
})
