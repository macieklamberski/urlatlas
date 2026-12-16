import { hackernews as feeds } from '../feeds/hackernews.js'
import { hosts, hackernews as pages } from '../pages/hackernews.js'
import { definePlatform } from '../utils/platforms.js'

export const hackernews = definePlatform({
  hosts,
  feeds,
  pages,
})
