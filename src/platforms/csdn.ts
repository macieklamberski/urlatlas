import { csdn as feeds } from '../feeds/csdn.js'
import { hosts, csdn as pages } from '../pages/csdn.js'
import { definePlatform } from '../utils/platforms.js'

export const csdn = definePlatform({
  hosts,
  feeds,
  pages,
})
