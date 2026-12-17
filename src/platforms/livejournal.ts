import { livejournal as feeds } from '../feeds/livejournal.js'
import { hosts, livejournal as pages } from '../pages/livejournal.js'
import { definePlatform } from '../utils/platforms.js'

export const livejournal = definePlatform({
  hosts,
  feeds,
  pages,
})
