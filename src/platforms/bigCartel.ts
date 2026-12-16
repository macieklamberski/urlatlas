import { bigCartel as feeds } from '../feeds/bigCartel.js'
import { hosts, bigCartel as pages } from '../pages/bigCartel.js'
import { definePlatform } from '../utils/platforms.js'

export const bigCartel = definePlatform({
  hosts,
  feeds,
  pages,
})
