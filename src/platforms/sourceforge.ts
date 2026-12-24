import { sourceforge as feeds } from '../tables/feeds/sourceforge.js'
import { hosts, sourceforge as pages } from '../tables/pages/sourceforge.js'
import { definePlatform } from '../utils/platforms.js'

export const sourceforge = definePlatform({
  hosts,
  feeds,
  pages,
  placeholderSites: ['https://sourceforge.net/'],
})
