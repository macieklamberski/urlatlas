import { freelists as feeds } from '../tables/feeds/freelists.js'
import { freelists as pages } from '../tables/pages/freelists.js'
import { definePlatform } from '../utils/platforms.js'

export const freelists = definePlatform({
  feeds,
  pages,
})
