import { acomics as feeds } from '../tables/feeds/acomics.js'
import { hosts, acomics as pages } from '../tables/pages/acomics.js'
import { definePlatform } from '../utils/platforms.js'

export const acomics = definePlatform({
  hosts,
  feeds,
  pages,
})
