import { openstatus as feeds } from '../feeds/openstatus.js'
import { hosts, openstatus as pages } from '../pages/openstatus.js'
import { definePlatform } from '../utils/platforms.js'

export const openstatus = definePlatform({
  hosts,
  feeds,
  pages,
})
