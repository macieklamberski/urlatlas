import { fireside as feeds } from '../feeds/fireside.js'
import { hosts, fireside as pages } from '../pages/fireside.js'
import { definePlatform } from '../utils/platforms.js'

export const fireside = definePlatform({
  hosts,
  feeds,
  pages,
})
