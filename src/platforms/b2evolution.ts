import { b2evolution as feeds } from '../tables/feeds/b2evolution.js'
import { b2evolution as pages } from '../tables/pages/b2evolution.js'
import { definePlatform } from '../utils/platforms.js'

export const b2evolution = definePlatform({
  feeds,
  pages,
})
