import { transistor as feeds } from '../feeds/transistor.js'
import { hosts, transistor as pages } from '../pages/transistor.js'
import { definePlatform } from '../utils/platforms.js'

export const transistor = definePlatform({
  hosts,
  feeds,
  pages,
})
