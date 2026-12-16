import { civicplus as feeds } from '../feeds/civicplus.js'
import { civicplus as pages } from '../pages/civicplus.js'
import { definePlatform } from '../utils/platforms.js'

export const civicplus = definePlatform({
  feeds,
  pages,
})
