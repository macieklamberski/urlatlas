import { listenStyle as feeds } from '../tables/feeds/listenStyle.js'
import { hosts, listenStyle as pages } from '../tables/pages/listenStyle.js'
import { definePlatform } from '../utils/platforms.js'

export const listenStyle = definePlatform({
  hosts,
  feeds,
  pages,
})
