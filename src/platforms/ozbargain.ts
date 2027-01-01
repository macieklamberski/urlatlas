import { ozbargain as feeds } from '../tables/feeds/ozbargain.js'
import { hosts, ozbargain as pages } from '../tables/pages/ozbargain.js'
import { definePlatform } from '../utils/platforms.js'

export const ozbargain = definePlatform({
  hosts,
  feeds,
  pages,
})
