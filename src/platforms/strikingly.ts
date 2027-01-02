import { strikingly as feeds } from '../tables/feeds/strikingly.js'
import { hosts, strikingly as pages } from '../tables/pages/strikingly.js'
import { definePlatform } from '../utils/platforms.js'

export const strikingly = definePlatform({
  hosts,
  feeds,
  pages,
})
