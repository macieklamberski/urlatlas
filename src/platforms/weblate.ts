import { weblate as feeds } from '../tables/feeds/weblate.js'
import { weblate as pages } from '../tables/pages/weblate.js'
import { definePlatform } from '../utils/platforms.js'

export const weblate = definePlatform({
  feeds,
  pages,
})
