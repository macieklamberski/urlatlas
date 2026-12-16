import { letterboxd as feeds } from '../feeds/letterboxd.js'
import { hosts, letterboxd as pages } from '../pages/letterboxd.js'
import { definePlatform } from '../utils/platforms.js'

export const letterboxd = definePlatform({
  hosts,
  feeds,
  pages,
})
