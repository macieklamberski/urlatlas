import { prose as feeds } from '../feeds/prose.js'
import { hosts, prose as pages } from '../pages/prose.js'
import { definePlatform } from '../utils/platforms.js'

export const prose = definePlatform({
  hosts,
  feeds,
  pages,
})
