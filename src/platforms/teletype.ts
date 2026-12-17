import { teletype as feeds } from '../feeds/teletype.js'
import { hosts, teletype as pages } from '../pages/teletype.js'
import { definePlatform } from '../utils/platforms.js'

export const teletype = definePlatform({
  hosts,
  feeds,
  pages,
})
