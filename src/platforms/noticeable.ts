import { noticeable as feeds } from '../feeds/noticeable.js'
import { hosts, noticeable as pages } from '../pages/noticeable.js'
import { definePlatform } from '../utils/platforms.js'

export const noticeable = definePlatform({
  hosts,
  feeds,
  pages,
})
