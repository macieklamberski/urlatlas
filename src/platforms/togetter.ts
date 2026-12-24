import { togetter as feeds } from '../tables/feeds/togetter.js'
import { hosts, togetter as pages } from '../tables/pages/togetter.js'
import { definePlatform } from '../utils/platforms.js'

export const togetter = definePlatform({
  hosts,
  feeds,
  pages,
})
