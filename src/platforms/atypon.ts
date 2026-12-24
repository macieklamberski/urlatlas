import { atypon as feeds } from '../tables/feeds/atypon.js'
import { hosts, atypon as pages } from '../tables/pages/atypon.js'
import { definePlatform } from '../utils/platforms.js'

export const atypon = definePlatform({
  hosts,
  feeds,
  pages,
})
