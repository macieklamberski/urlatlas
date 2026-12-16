import { typecho as feeds } from '../feeds/typecho.js'
import { typecho as pages } from '../pages/typecho.js'
import { definePlatform } from '../utils/platforms.js'

export const typecho = definePlatform({
  feeds,
  pages,
})
