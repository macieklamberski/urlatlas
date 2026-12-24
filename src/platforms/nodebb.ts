import { nodebb as feeds } from '../tables/feeds/nodebb.js'
import { nodebb as pages } from '../tables/pages/nodebb.js'
import { definePlatform } from '../utils/platforms.js'

export const nodebb = definePlatform({
  feeds,
  pages,
})
