import { justia as feeds } from '../tables/feeds/justia.js'
import { justia as pages } from '../tables/pages/justia.js'
import { definePlatform } from '../utils/platforms.js'

export const justia = definePlatform({
  feeds,
  pages,
})
