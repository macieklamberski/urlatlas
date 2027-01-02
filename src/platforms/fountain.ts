import { fountain as feeds } from '../tables/feeds/fountain.js'
import { hosts, fountain as pages } from '../tables/pages/fountain.js'
import { definePlatform } from '../utils/platforms.js'

export const fountain = definePlatform({
  hosts,
  feeds,
  pages,
})
