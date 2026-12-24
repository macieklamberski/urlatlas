import { peertube as feeds } from '../tables/feeds/peertube.js'
import { peertube as pages } from '../tables/pages/peertube.js'
import { definePlatform } from '../utils/platforms.js'

export const peertube = definePlatform({
  feeds,
  pages,
})
