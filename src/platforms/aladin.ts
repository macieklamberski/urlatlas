import { aladin as feeds } from '../tables/feeds/aladin.js'
import { hosts, aladin as pages } from '../tables/pages/aladin.js'
import { definePlatform } from '../utils/platforms.js'

export const aladin = definePlatform({
  hosts,
  feeds,
  pages,
})
