import { virtualGlobetrotting as feeds } from '../tables/feeds/virtualGlobetrotting.js'
import { hosts, virtualGlobetrotting as pages } from '../tables/pages/virtualGlobetrotting.js'
import { definePlatform } from '../utils/platforms.js'

export const virtualGlobetrotting = definePlatform({
  hosts,
  feeds,
  pages,
})
