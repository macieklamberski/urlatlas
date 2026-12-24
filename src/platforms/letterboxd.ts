import { letterboxd as feeds } from '../tables/feeds/letterboxd.js'
import { hosts, letterboxd as pages } from '../tables/pages/letterboxd.js'
import { definePlatform } from '../utils/platforms.js'

export const letterboxd = definePlatform({
  hosts,
  feeds,
  pages,
})
