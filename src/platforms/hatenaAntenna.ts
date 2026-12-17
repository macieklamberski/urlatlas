import { hatenaAntenna as feeds } from '../feeds/hatenaAntenna.js'
import { hosts, hatenaAntenna as pages } from '../pages/hatenaAntenna.js'
import { definePlatform } from '../utils/platforms.js'

export const hatenaAntenna = definePlatform({
  hosts,
  feeds,
  pages,
})
