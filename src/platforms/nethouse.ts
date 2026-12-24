import { nethouse as feeds } from '../tables/feeds/nethouse.js'
import { hosts, nethouse as pages } from '../tables/pages/nethouse.js'
import { definePlatform } from '../utils/platforms.js'

export const nethouse = definePlatform({
  hosts,
  feeds,
  pages,
})
