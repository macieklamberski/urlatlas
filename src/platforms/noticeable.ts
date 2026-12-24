import { noticeable as feeds } from '../tables/feeds/noticeable.js'
import { hosts, noticeable as pages } from '../tables/pages/noticeable.js'
import { definePlatform } from '../utils/platforms.js'

export const noticeable = definePlatform({
  hosts,
  feeds,
  pages,
})
