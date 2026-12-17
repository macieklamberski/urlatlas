import { bluesky as feeds } from '../feeds/bluesky.js'
import { hosts, bluesky as pages } from '../pages/bluesky.js'
import { definePlatform } from '../utils/platforms.js'

export const bluesky = definePlatform({
  hosts,
  feeds,
  pages,
})
