import { docswell as feeds } from '../tables/feeds/docswell.js'
import { hosts, docswell as pages } from '../tables/pages/docswell.js'
import { definePlatform } from '../utils/platforms.js'

export const docswell = definePlatform({
  hosts,
  feeds,
  pages,
})
