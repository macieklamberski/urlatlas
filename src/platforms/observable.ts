import { observable as feeds } from '../tables/feeds/observable.js'
import { hosts, observable as pages } from '../tables/pages/observable.js'
import { definePlatform } from '../utils/platforms.js'

export const observable = definePlatform({
  hosts,
  feeds,
  pages,
})
