import { writeas as feeds } from '../tables/feeds/writeas.js'
import { hosts, writeas as pages } from '../tables/pages/writeas.js'
import { definePlatform } from '../utils/platforms.js'

export const writeas = definePlatform({
  hosts,
  feeds,
  pages,
})
