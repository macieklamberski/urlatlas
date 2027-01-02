import { photo35 as feeds } from '../tables/feeds/photo35.js'
import { hosts, photo35 as pages } from '../tables/pages/photo35.js'
import { definePlatform } from '../utils/platforms.js'

export const photo35 = definePlatform({
  hosts,
  feeds,
  pages,
})
