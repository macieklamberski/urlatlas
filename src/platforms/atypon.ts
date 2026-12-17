import { atypon as feeds } from '../feeds/atypon.js'
import { hosts, atypon as pages } from '../pages/atypon.js'
import { definePlatform } from '../utils/platforms.js'

export const atypon = definePlatform({
  hosts,
  feeds,
  pages,
})
