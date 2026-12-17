import { tischtennislive as feeds } from '../feeds/tischtennislive.js'
import { hosts, tischtennislive as pages } from '../pages/tischtennislive.js'
import { definePlatform } from '../utils/platforms.js'

export const tischtennislive = definePlatform({
  hosts,
  feeds,
  pages,
})
