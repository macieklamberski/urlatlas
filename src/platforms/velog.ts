import { velog as feeds } from '../feeds/velog.js'
import { hosts, velog as pages } from '../pages/velog.js'
import { definePlatform } from '../utils/platforms.js'

export const velog = definePlatform({
  hosts,
  feeds,
  pages,
})
