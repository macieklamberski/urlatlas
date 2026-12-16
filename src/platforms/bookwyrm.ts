import { bookwyrm as feeds } from '../feeds/bookwyrm.js'
import { bookwyrm as pages } from '../pages/bookwyrm.js'
import { definePlatform } from '../utils/platforms.js'

export const bookwyrm = definePlatform({
  feeds,
  pages,
})
