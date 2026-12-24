import { rssCom as feeds } from '../tables/feeds/rssCom.js'
import { hosts, rssCom as pages } from '../tables/pages/rssCom.js'
import { definePlatform } from '../utils/platforms.js'

export const rssCom = definePlatform({
  hosts,
  feeds,
  pages,
})
