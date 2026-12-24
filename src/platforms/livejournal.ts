import { livejournal as feeds } from '../tables/feeds/livejournal.js'
import { hosts, livejournal as pages } from '../tables/pages/livejournal.js'
import { definePlatform } from '../utils/platforms.js'

export const livejournal = definePlatform({
  hosts,
  feeds,
  pages,
})
