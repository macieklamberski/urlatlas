import { newsblur as feeds } from '../tables/feeds/newsblur.js'
import { hosts, newsblur as pages } from '../tables/pages/newsblur.js'
import { definePlatform } from '../utils/platforms.js'

export const newsblur = definePlatform({
  hosts,
  feeds,
  pages,
})
