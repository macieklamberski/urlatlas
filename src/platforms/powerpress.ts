import { powerpress as feeds } from '../tables/feeds/powerpress.js'
import { powerpress as pages } from '../tables/pages/powerpress.js'
import { definePlatform } from '../utils/platforms.js'

export const powerpress = definePlatform({
  feeds,
  pages,
})
