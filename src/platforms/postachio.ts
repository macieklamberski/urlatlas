import { postachio as feeds } from '../tables/feeds/postachio.js'
import { hosts, postachio as pages } from '../tables/pages/postachio.js'
import { definePlatform } from '../utils/platforms.js'

export const postachio = definePlatform({
  hosts,
  feeds,
  pages,
})
