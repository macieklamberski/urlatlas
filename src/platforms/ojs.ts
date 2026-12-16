import { ojs as feeds } from '../feeds/ojs.js'
import { ojs as pages } from '../pages/ojs.js'
import { definePlatform } from '../utils/platforms.js'

export const ojs = definePlatform({
  feeds,
  pages,
})
