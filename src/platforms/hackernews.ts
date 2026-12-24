import { hackernews as feeds } from '../tables/feeds/hackernews.js'
import { hosts, hackernews as pages } from '../tables/pages/hackernews.js'
import { definePlatform } from '../utils/platforms.js'

export const hackernews = definePlatform({
  hosts,
  feeds,
  pages,
})
