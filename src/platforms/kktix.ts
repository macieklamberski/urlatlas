import { kktix as feeds } from '../tables/feeds/kktix.js'
import { hosts, kktix as pages } from '../tables/pages/kktix.js'
import { definePlatform } from '../utils/platforms.js'

export const kktix = definePlatform({
  hosts,
  feeds,
  pages,
})
