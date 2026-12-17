import { shinobi as feeds } from '../feeds/shinobi.js'
import { hosts, shinobi as pages } from '../pages/shinobi.js'
import { definePlatform } from '../utils/platforms.js'

export const shinobi = definePlatform({
  hosts,
  feeds,
  pages,
})
