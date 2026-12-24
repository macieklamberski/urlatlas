import { wikidot as feeds } from '../tables/feeds/wikidot.js'
import { hosts, wikidot as pages } from '../tables/pages/wikidot.js'
import { definePlatform } from '../utils/platforms.js'

export const wikidot = definePlatform({
  hosts,
  feeds,
  pages,
})
