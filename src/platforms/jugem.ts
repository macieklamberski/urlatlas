import { jugem as feeds } from '../feeds/jugem.js'
import { hosts, jugem as pages } from '../pages/jugem.js'
import { definePlatform } from '../utils/platforms.js'

export const jugem = definePlatform({
  hosts,
  feeds,
  pages,
})
