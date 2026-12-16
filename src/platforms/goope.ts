import { goope as feeds } from '../feeds/goope.js'
import { hosts, goope as pages } from '../pages/goope.js'
import { definePlatform } from '../utils/platforms.js'

export const goope = definePlatform({
  hosts,
  feeds,
  pages,
})
