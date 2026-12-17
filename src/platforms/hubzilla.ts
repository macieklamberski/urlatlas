import { hubzilla as feeds } from '../feeds/hubzilla.js'
import { hubzilla as pages } from '../pages/hubzilla.js'
import { definePlatform } from '../utils/platforms.js'

export const hubzilla = definePlatform({
  feeds,
  pages,
})
