import { ning as feeds } from '../feeds/ning.js'
import { hosts, ning as pages } from '../pages/ning.js'
import { definePlatform } from '../utils/platforms.js'

export const ning = definePlatform({
  hosts,
  feeds,
  pages,
})
