import { kktix as feeds } from '../feeds/kktix.js'
import { hosts, kktix as pages } from '../pages/kktix.js'
import { definePlatform } from '../utils/platforms.js'

export const kktix = definePlatform({
  hosts,
  feeds,
  pages,
})
