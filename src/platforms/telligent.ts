import { telligent as feeds } from '../tables/feeds/telligent.js'
import { telligent as pages } from '../tables/pages/telligent.js'
import { definePlatform } from '../utils/platforms.js'

export const telligent = definePlatform({
  feeds,
  pages,
})
