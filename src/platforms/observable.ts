import { observable as feeds } from '../feeds/observable.js'
import { hosts, observable as pages } from '../pages/observable.js'
import { definePlatform } from '../utils/platforms.js'

export const observable = definePlatform({
  hosts,
  feeds,
  pages,
})
