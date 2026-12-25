import { datalifeEngine as feeds } from '../tables/feeds/datalifeEngine.js'
import { datalifeEngine as pages } from '../tables/pages/datalifeEngine.js'
import { definePlatform } from '../utils/platforms.js'

export const datalifeEngine = definePlatform({
  feeds,
  pages,
})
