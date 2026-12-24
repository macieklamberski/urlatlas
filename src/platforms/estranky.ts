import { estranky as feeds } from '../tables/feeds/estranky.js'
import { hosts, estranky as pages } from '../tables/pages/estranky.js'
import { definePlatform } from '../utils/platforms.js'

export const estranky = definePlatform({
  hosts,
  feeds,
  pages,
})
