import { bookwyrm as feeds } from '../tables/feeds/bookwyrm.js'
import { bookwyrm as pages } from '../tables/pages/bookwyrm.js'
import { definePlatform } from '../utils/platforms.js'

export const bookwyrm = definePlatform({
  feeds,
  pages,
})
