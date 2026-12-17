import { postachio as feeds } from '../feeds/postachio.js'
import { hosts, postachio as pages } from '../pages/postachio.js'
import { definePlatform } from '../utils/platforms.js'

export const postachio = definePlatform({
  hosts,
  feeds,
  pages,
})
