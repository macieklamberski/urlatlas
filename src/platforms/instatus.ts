import { instatus as feeds } from '../feeds/instatus.js'
import { hosts, instatus as pages } from '../pages/instatus.js'
import { definePlatform } from '../utils/platforms.js'

export const instatus = definePlatform({
  hosts,
  feeds,
  pages,
})
