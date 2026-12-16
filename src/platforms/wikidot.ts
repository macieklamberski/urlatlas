import { wikidot as feeds } from '../feeds/wikidot.js'
import { hosts, wikidot as pages } from '../pages/wikidot.js'
import { definePlatform } from '../utils/platforms.js'

export const wikidot = definePlatform({
  hosts,
  feeds,
  pages,
})
