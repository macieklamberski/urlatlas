import { atwiki as feeds } from '../tables/feeds/atwiki.js'
import { hosts, atwiki as pages } from '../tables/pages/atwiki.js'
import { definePlatform } from '../utils/platforms.js'

export const atwiki = definePlatform({
  hosts,
  feeds,
  pages,
})
