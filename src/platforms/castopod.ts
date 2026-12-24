import { castopod as feeds } from '../tables/feeds/castopod.js'
import { castopod as pages } from '../tables/pages/castopod.js'
import { definePlatform } from '../utils/platforms.js'

export const castopod = definePlatform({
  feeds,
  pages,
})
