import { buzzsprout as feeds } from '../tables/feeds/buzzsprout.js'
import { hosts, buzzsprout as pages } from '../tables/pages/buzzsprout.js'
import { definePlatform } from '../utils/platforms.js'

export const buzzsprout = definePlatform({
  hosts,
  feeds,
  pages,
})
