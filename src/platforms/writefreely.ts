import { writefreely as feeds } from '../feeds/writefreely.js'
import { writefreely as pages } from '../pages/writefreely.js'
import { definePlatform } from '../utils/platforms.js'

export const writefreely = definePlatform({
  feeds,
  pages,
})
