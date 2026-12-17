import { writeas as feeds } from '../feeds/writeas.js'
import { hosts, writeas as pages } from '../pages/writeas.js'
import { definePlatform } from '../utils/platforms.js'

export const writeas = definePlatform({
  hosts,
  feeds,
  pages,
})
