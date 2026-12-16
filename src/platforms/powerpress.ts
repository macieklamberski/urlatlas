import { powerpress as feeds } from '../feeds/powerpress.js'
import { powerpress as pages } from '../pages/powerpress.js'
import { definePlatform } from '../utils/platforms.js'

export const powerpress = definePlatform({
  feeds,
  pages,
})
