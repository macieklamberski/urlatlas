import { dreamwidth as feeds } from '../feeds/dreamwidth.js'
import { hosts, dreamwidth as pages } from '../pages/dreamwidth.js'
import { definePlatform } from '../utils/platforms.js'

export const dreamwidth = definePlatform({
  hosts,
  feeds,
  pages,
})
