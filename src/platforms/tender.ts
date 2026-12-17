import { tender as feeds } from '../feeds/tender.js'
import { hosts, tender as pages } from '../pages/tender.js'
import { definePlatform } from '../utils/platforms.js'

export const tender = definePlatform({
  hosts,
  feeds,
  pages,
})
