import { jamroom as feeds } from '../tables/feeds/jamroom.js'
import { jamroom as pages } from '../tables/pages/jamroom.js'
import { definePlatform } from '../utils/platforms.js'

export const jamroom = definePlatform({
  feeds,
  pages,
})
