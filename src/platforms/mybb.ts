import { mybb as feeds } from '../feeds/mybb.js'
import { mybb as pages } from '../pages/mybb.js'
import { definePlatform } from '../utils/platforms.js'

export const mybb = definePlatform({
  feeds,
  pages,
})
