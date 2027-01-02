import { courtlistener as feeds } from '../tables/feeds/courtlistener.js'
import { hosts, courtlistener as pages } from '../tables/pages/courtlistener.js'
import { definePlatform } from '../utils/platforms.js'

export const courtlistener = definePlatform({
  hosts,
  feeds,
  pages,
})
