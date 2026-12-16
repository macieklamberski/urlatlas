import { huffduffer as feeds } from '../feeds/huffduffer.js'
import { hosts, huffduffer as pages } from '../pages/huffduffer.js'
import { definePlatform } from '../utils/platforms.js'

export const huffduffer = definePlatform({
  hosts,
  feeds,
  pages,
})
