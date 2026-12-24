import { pixelfed as feeds } from '../tables/feeds/pixelfed.js'
import { pixelfed as pages } from '../tables/pages/pixelfed.js'
import { definePlatform } from '../utils/platforms.js'

export const pixelfed = definePlatform({
  feeds,
  pages,
})
