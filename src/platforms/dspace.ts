import { dspace as feeds } from '../feeds/dspace.js'
import { dspace as pages } from '../pages/dspace.js'
import { definePlatform } from '../utils/platforms.js'

export const dspace = definePlatform({
  feeds,
  pages,
})
