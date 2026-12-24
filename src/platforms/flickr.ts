import { flickr as feeds } from '../tables/feeds/flickr.js'
import { hosts, flickr as pages } from '../tables/pages/flickr.js'
import { definePlatform } from '../utils/platforms.js'

export const flickr = definePlatform({
  hosts,
  feeds,
  pages,
})
