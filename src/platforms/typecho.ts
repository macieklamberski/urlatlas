import { typecho as feeds } from '../tables/feeds/typecho.js'
import { typecho as pages } from '../tables/pages/typecho.js'
import { definePlatform } from '../utils/platforms.js'

export const typecho = definePlatform({
  feeds,
  pages,
})
