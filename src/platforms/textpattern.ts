import { textpattern as feeds } from '../tables/feeds/textpattern.js'
import { textpattern as pages } from '../tables/pages/textpattern.js'
import { definePlatform } from '../utils/platforms.js'

export const textpattern = definePlatform({
  feeds,
  pages,
})
