import { atwiki as feeds } from '../feeds/atwiki.js'
import { hosts, atwiki as pages } from '../pages/atwiki.js'
import { definePlatform } from '../utils/platforms.js'

export const atwiki = definePlatform({
  hosts,
  feeds,
  pages,
})
