import { postype as feeds } from '../feeds/postype.js'
import { hosts, postype as pages } from '../pages/postype.js'
import { definePlatform } from '../utils/platforms.js'

export const postype = definePlatform({
  hosts,
  feeds,
  pages,
})
