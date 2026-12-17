import { b2evolution as feeds } from '../feeds/b2evolution.js'
import { b2evolution as pages } from '../pages/b2evolution.js'
import { definePlatform } from '../utils/platforms.js'

export const b2evolution = definePlatform({
  feeds,
  pages,
})
