import { acomics as feeds } from '../feeds/acomics.js'
import { hosts, acomics as pages } from '../pages/acomics.js'
import { definePlatform } from '../utils/platforms.js'

export const acomics = definePlatform({
  hosts,
  feeds,
  pages,
})
