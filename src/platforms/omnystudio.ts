import { omnystudio as feeds } from '../feeds/omnystudio.js'
import { hosts, omnystudio as pages } from '../pages/omnystudio.js'
import { definePlatform } from '../utils/platforms.js'

export const omnystudio = definePlatform({
  hosts,
  feeds,
  pages,
})
