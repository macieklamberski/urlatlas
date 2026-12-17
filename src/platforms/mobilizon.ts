import { mobilizon as feeds } from '../feeds/mobilizon.js'
import { mobilizon as pages } from '../pages/mobilizon.js'
import { definePlatform } from '../utils/platforms.js'

export const mobilizon = definePlatform({
  feeds,
  pages,
})
