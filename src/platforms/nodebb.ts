import { nodebb as feeds } from '../feeds/nodebb.js'
import { nodebb as pages } from '../pages/nodebb.js'
import { definePlatform } from '../utils/platforms.js'

export const nodebb = definePlatform({
  feeds,
  pages,
})
