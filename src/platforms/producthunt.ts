import { producthunt as feeds } from '../feeds/producthunt.js'
import { hosts, producthunt as pages } from '../pages/producthunt.js'
import { definePlatform } from '../utils/platforms.js'

export const producthunt = definePlatform({
  hosts,
  feeds,
  pages,
})
