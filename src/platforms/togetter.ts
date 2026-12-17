import { togetter as feeds } from '../feeds/togetter.js'
import { hosts, togetter as pages } from '../pages/togetter.js'
import { definePlatform } from '../utils/platforms.js'

export const togetter = definePlatform({
  hosts,
  feeds,
  pages,
})
