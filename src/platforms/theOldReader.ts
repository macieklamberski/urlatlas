import { theOldReader as feeds } from '../tables/feeds/theOldReader.js'
import { hosts, theOldReader as pages } from '../tables/pages/theOldReader.js'
import { definePlatform } from '../utils/platforms.js'

export const theOldReader = definePlatform({
  hosts,
  feeds,
  pages,
})
