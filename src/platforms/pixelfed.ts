import { pixelfed as feeds } from '../feeds/pixelfed.js'
import { pixelfed as pages } from '../pages/pixelfed.js'
import { definePlatform } from '../utils/platforms.js'

export const pixelfed = definePlatform({
  feeds,
  pages,
})
