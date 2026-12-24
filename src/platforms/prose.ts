import { prose as feeds } from '../tables/feeds/prose.js'
import { hosts, prose as pages } from '../tables/pages/prose.js'
import { definePlatform } from '../utils/platforms.js'

export const prose = definePlatform({
  hosts,
  feeds,
  pages,
})
