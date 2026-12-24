import { homeland as feeds } from '../tables/feeds/homeland.js'
import { homeland as pages } from '../tables/pages/homeland.js'
import { definePlatform } from '../utils/platforms.js'

export const homeland = definePlatform({
  feeds,
  pages,
})
