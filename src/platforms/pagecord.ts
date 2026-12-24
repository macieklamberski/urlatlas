import { pagecord as feeds } from '../tables/feeds/pagecord.js'
import { hosts, pagecord as pages } from '../tables/pages/pagecord.js'
import { definePlatform } from '../utils/platforms.js'

export const pagecord = definePlatform({
  hosts,
  feeds,
  pages,
})
