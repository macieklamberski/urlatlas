import { castopod as feeds } from '../feeds/castopod.js'
import { castopod as pages } from '../pages/castopod.js'
import { definePlatform } from '../utils/platforms.js'

export const castopod = definePlatform({
  feeds,
  pages,
})
