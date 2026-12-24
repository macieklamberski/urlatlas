import { gancio as feeds } from '../tables/feeds/gancio.js'
import { gancio as pages } from '../tables/pages/gancio.js'
import { definePlatform } from '../utils/platforms.js'

export const gancio = definePlatform({
  feeds,
  pages,
})
