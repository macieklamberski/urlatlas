import { writefreely as feeds } from '../tables/feeds/writefreely.js'
import { writefreely as pages } from '../tables/pages/writefreely.js'
import { definePlatform } from '../utils/platforms.js'

export const writefreely = definePlatform({
  feeds,
  pages,
})
