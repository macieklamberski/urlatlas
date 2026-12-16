import { wildApricot as feeds } from '../feeds/wildApricot.js'
import { hosts, wildApricot as pages } from '../pages/wildApricot.js'
import { definePlatform } from '../utils/platforms.js'

export const wildApricot = definePlatform({
  hosts,
  feeds,
  pages,
})
