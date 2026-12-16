import { reddit as feeds } from '../feeds/reddit.js'
import { hosts, reddit as pages } from '../pages/reddit.js'
import { definePlatform } from '../utils/platforms.js'

export const reddit = definePlatform({
  hosts,
  feeds,
  pages,
})
