import { castos as feeds } from '../feeds/castos.js'
import { hosts, castos as pages } from '../pages/castos.js'
import { definePlatform } from '../utils/platforms.js'

export const castos = definePlatform({
  hosts,
  feeds,
  pages,
})
