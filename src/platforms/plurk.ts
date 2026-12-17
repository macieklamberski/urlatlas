import { plurk as feeds } from '../feeds/plurk.js'
import { hosts, plurk as pages } from '../pages/plurk.js'
import { definePlatform } from '../utils/platforms.js'

export const plurk = definePlatform({
  hosts,
  feeds,
  pages,
})
