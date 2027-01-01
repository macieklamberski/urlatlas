import { logosSermons as feeds } from '../tables/feeds/logosSermons.js'
import { hosts, logosSermons as pages } from '../tables/pages/logosSermons.js'
import { definePlatform } from '../utils/platforms.js'

export const logosSermons = definePlatform({
  hosts,
  feeds,
  pages,
})
