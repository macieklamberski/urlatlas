import { buzzsprout as feeds } from '../feeds/buzzsprout.js'
import { hosts, buzzsprout as pages } from '../pages/buzzsprout.js'
import { definePlatform } from '../utils/platforms.js'

export const buzzsprout = definePlatform({
  hosts,
  feeds,
  pages,
})
