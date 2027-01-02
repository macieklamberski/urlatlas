import { gets as feeds } from '../tables/feeds/gets.js'
import { hosts, gets as pages } from '../tables/pages/gets.js'
import { definePlatform } from '../utils/platforms.js'

export const gets = definePlatform({
  hosts,
  feeds,
  pages,
})
