import { metroPublisher as feeds } from '../tables/feeds/metroPublisher.js'
import { metroPublisher as pages } from '../tables/pages/metroPublisher.js'
import { definePlatform } from '../utils/platforms.js'

export const metroPublisher = definePlatform({
  feeds,
  pages,
})
