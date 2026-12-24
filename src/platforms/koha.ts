import { koha as feeds } from '../tables/feeds/koha.js'
import { hosts, koha as pages } from '../tables/pages/koha.js'
import { definePlatform } from '../utils/platforms.js'

export const koha = definePlatform({
  hosts,
  feeds,
  pages,
})
