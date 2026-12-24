import { paragraph as feeds } from '../tables/feeds/paragraph.js'
import { hosts, paragraph as pages } from '../tables/pages/paragraph.js'
import { definePlatform } from '../utils/platforms.js'

export const paragraph = definePlatform({
  hosts,
  feeds,
  pages,
})
