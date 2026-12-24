import { mobilizon as feeds } from '../tables/feeds/mobilizon.js'
import { mobilizon as pages } from '../tables/pages/mobilizon.js'
import { definePlatform } from '../utils/platforms.js'

export const mobilizon = definePlatform({
  feeds,
  pages,
})
