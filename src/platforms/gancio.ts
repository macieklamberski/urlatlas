import { gancio as feeds } from '../feeds/gancio.js'
import { gancio as pages } from '../pages/gancio.js'
import { definePlatform } from '../utils/platforms.js'

export const gancio = definePlatform({
  feeds,
  pages,
})
