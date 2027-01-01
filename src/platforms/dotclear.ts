import { dotclear as feeds } from '../tables/feeds/dotclear.js'
import { dotclear as pages } from '../tables/pages/dotclear.js'
import { definePlatform } from '../utils/platforms.js'

export const dotclear = definePlatform({
  feeds,
  pages,
})
