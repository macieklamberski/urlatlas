import { wildApricot as feeds } from '../tables/feeds/wildApricot.js'
import { hosts, wildApricot as pages } from '../tables/pages/wildApricot.js'
import { definePlatform } from '../utils/platforms.js'

export const wildApricot = definePlatform({
  hosts,
  feeds,
  pages,
})
