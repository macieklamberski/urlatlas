import { peertube as feeds } from '../feeds/peertube.js'
import { peertube as pages } from '../pages/peertube.js'
import { definePlatform } from '../utils/platforms.js'

export const peertube = definePlatform({
  feeds,
  pages,
})
