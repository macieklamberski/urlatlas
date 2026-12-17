import { textpattern as feeds } from '../feeds/textpattern.js'
import { textpattern as pages } from '../pages/textpattern.js'
import { definePlatform } from '../utils/platforms.js'

export const textpattern = definePlatform({
  feeds,
  pages,
})
