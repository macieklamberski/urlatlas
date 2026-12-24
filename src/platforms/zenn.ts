import { zenn as feeds } from '../tables/feeds/zenn.js'
import { hosts, zenn as pages } from '../tables/pages/zenn.js'
import { definePlatform } from '../utils/platforms.js'

export const zenn = definePlatform({
  hosts,
  feeds,
  pages,
})
