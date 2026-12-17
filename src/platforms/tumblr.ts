import { tumblr as feeds } from '../feeds/tumblr.js'
import { hosts, tumblr as pages } from '../pages/tumblr.js'
import { definePlatform } from '../utils/platforms.js'

export const tumblr = definePlatform({
  hosts,
  feeds,
  pages,
})
