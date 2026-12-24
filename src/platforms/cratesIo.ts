import { cratesIo as feeds } from '../tables/feeds/cratesIo.js'
import { hosts, cratesIo as pages } from '../tables/pages/cratesIo.js'
import { definePlatform } from '../utils/platforms.js'

export const cratesIo = definePlatform({
  hosts,
  feeds,
  pages,
})
