import { rssCom as feeds } from '../feeds/rssCom.js'
import { hosts, rssCom as pages } from '../pages/rssCom.js'
import { definePlatform } from '../utils/platforms.js'

export const rssCom = definePlatform({
  hosts,
  feeds,
  pages,
})
