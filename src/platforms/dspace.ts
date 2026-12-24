import { dspace as feeds } from '../tables/feeds/dspace.js'
import { dspace as pages } from '../tables/pages/dspace.js'
import { definePlatform } from '../utils/platforms.js'

export const dspace = definePlatform({
  feeds,
  pages,
})
