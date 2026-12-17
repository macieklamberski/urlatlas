import { paragraph as feeds } from '../feeds/paragraph.js'
import { hosts, paragraph as pages } from '../pages/paragraph.js'
import { definePlatform } from '../utils/platforms.js'

export const paragraph = definePlatform({
  hosts,
  feeds,
  pages,
})
