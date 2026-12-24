import { mybb as feeds } from '../tables/feeds/mybb.js'
import { mybb as pages } from '../tables/pages/mybb.js'
import { definePlatform } from '../utils/platforms.js'

export const mybb = definePlatform({
  feeds,
  pages,
})
