import { ojs as feeds } from '../tables/feeds/ojs.js'
import { ojs as pages } from '../tables/pages/ojs.js'
import { definePlatform } from '../utils/platforms.js'

export const ojs = definePlatform({
  feeds,
  pages,
})
