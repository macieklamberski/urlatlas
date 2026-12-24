import { csdn as feeds } from '../tables/feeds/csdn.js'
import { hosts, csdn as pages } from '../tables/pages/csdn.js'
import { definePlatform } from '../utils/platforms.js'

export const csdn = definePlatform({
  hosts,
  feeds,
  pages,
})
