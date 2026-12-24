import { velog as feeds } from '../tables/feeds/velog.js'
import { hosts, velog as pages } from '../tables/pages/velog.js'
import { definePlatform } from '../utils/platforms.js'

export const velog = definePlatform({
  hosts,
  feeds,
  pages,
})
