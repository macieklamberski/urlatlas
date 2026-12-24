import { dreamwidth as feeds } from '../tables/feeds/dreamwidth.js'
import { hosts, dreamwidth as pages } from '../tables/pages/dreamwidth.js'
import { definePlatform } from '../utils/platforms.js'

export const dreamwidth = definePlatform({
  hosts,
  feeds,
  pages,
})
