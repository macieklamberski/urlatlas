import { cratesIo as feeds } from '../feeds/cratesIo.js'
import { hosts, cratesIo as pages } from '../pages/cratesIo.js'
import { definePlatform } from '../utils/platforms.js'

export const cratesIo = definePlatform({
  hosts,
  feeds,
  pages,
})
