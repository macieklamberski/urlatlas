import { soundwise as feeds } from '../tables/feeds/soundwise.js'
import { hosts, soundwise as pages } from '../tables/pages/soundwise.js'
import { definePlatform } from '../utils/platforms.js'

export const soundwise = definePlatform({
  hosts,
  feeds,
  pages,
})
