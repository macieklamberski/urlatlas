import { proboards as feeds } from '../tables/feeds/proboards.js'
import { hosts, proboards as pages } from '../tables/pages/proboards.js'
import { definePlatform } from '../utils/platforms.js'

export const proboards = definePlatform({
  hosts,
  feeds,
  pages,
})
