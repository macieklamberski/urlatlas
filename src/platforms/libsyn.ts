import { libsyn as feeds } from '../feeds/libsyn.js'
import { hosts, libsyn as pages } from '../pages/libsyn.js'
import { definePlatform } from '../utils/platforms.js'

export const libsyn = definePlatform({
  hosts,
  feeds,
  pages,
})
