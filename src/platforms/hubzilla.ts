import { hubzilla as feeds } from '../tables/feeds/hubzilla.js'
import { hubzilla as pages } from '../tables/pages/hubzilla.js'
import { definePlatform } from '../utils/platforms.js'

export const hubzilla = definePlatform({
  feeds,
  pages,
})
