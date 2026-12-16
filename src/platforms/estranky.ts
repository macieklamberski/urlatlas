import { estranky as feeds } from '../feeds/estranky.js'
import { hosts, estranky as pages } from '../pages/estranky.js'
import { definePlatform } from '../utils/platforms.js'

export const estranky = definePlatform({
  hosts,
  feeds,
  pages,
})
