import { proboards as feeds } from '../feeds/proboards.js'
import { hosts, proboards as pages } from '../pages/proboards.js'
import { definePlatform } from '../utils/platforms.js'

export const proboards = definePlatform({
  hosts,
  feeds,
  pages,
})
