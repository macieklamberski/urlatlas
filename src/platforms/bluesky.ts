import { bluesky as feeds } from '../tables/feeds/bluesky.js'
import { hosts, bluesky as pages } from '../tables/pages/bluesky.js'
import { definePlatform } from '../utils/platforms.js'

export const bluesky = definePlatform({
  hosts,
  feeds,
  pages,
})
