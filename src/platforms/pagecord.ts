import { pagecord as feeds } from '../feeds/pagecord.js'
import { hosts, pagecord as pages } from '../pages/pagecord.js'
import { definePlatform } from '../utils/platforms.js'

export const pagecord = definePlatform({
  hosts,
  feeds,
  pages,
})
