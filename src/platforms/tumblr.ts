import { tumblr as feeds } from '../tables/feeds/tumblr.js'
import { hosts, tumblr as pages } from '../tables/pages/tumblr.js'
import { definePlatform } from '../utils/platforms.js'

export const tumblr = definePlatform({
  hosts,
  feeds,
  pages,
})
