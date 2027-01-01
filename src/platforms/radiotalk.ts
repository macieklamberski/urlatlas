import { radiotalk as feeds } from '../tables/feeds/radiotalk.js'
import { hosts, radiotalk as pages } from '../tables/pages/radiotalk.js'
import { definePlatform } from '../utils/platforms.js'

export const radiotalk = definePlatform({
  hosts,
  feeds,
  pages,
})
