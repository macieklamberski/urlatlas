import { lobsters as feeds } from '../feeds/lobsters.js'
import { hosts, lobsters as pages } from '../pages/lobsters.js'
import { definePlatform } from '../utils/platforms.js'

export const lobsters = definePlatform({
  hosts,
  feeds,
  pages,
  placeholderSites: ['https://lobste.rs/'],
})
