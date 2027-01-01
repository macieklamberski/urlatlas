import { buddypress as feeds } from '../tables/feeds/buddypress.js'
import { buddypress as pages } from '../tables/pages/buddypress.js'
import { definePlatform } from '../utils/platforms.js'

export const buddypress = definePlatform({
  feeds,
  pages,
})
