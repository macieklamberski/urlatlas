import { listed as feeds } from '../feeds/listed.js'
import { hosts, listed as pages } from '../pages/listed.js'
import { definePlatform } from '../utils/platforms.js'

export const listed = definePlatform({
  hosts,
  feeds,
  pages,
})
