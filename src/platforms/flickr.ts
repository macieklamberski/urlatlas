import { flickr as feeds } from '../feeds/flickr.js'
import { hosts, flickr as pages } from '../pages/flickr.js'
import { definePlatform } from '../utils/platforms.js'

export const flickr = definePlatform({
  hosts,
  feeds,
  pages,
})
