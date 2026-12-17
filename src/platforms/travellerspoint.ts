import { travellerspoint as feeds } from '../feeds/travellerspoint.js'
import { hosts, travellerspoint as pages } from '../pages/travellerspoint.js'
import { definePlatform } from '../utils/platforms.js'

export const travellerspoint = definePlatform({
  hosts,
  feeds,
  pages,
})
