import { jinbo as feeds } from '../feeds/jinbo.js'
import { hosts, jinbo as pages } from '../pages/jinbo.js'
import { definePlatform } from '../utils/platforms.js'

export const jinbo = definePlatform({
  hosts,
  feeds,
  pages,
})
