import { aladin as feeds } from '../feeds/aladin.js'
import { hosts, aladin as pages } from '../pages/aladin.js'
import { definePlatform } from '../utils/platforms.js'

export const aladin = definePlatform({
  hosts,
  feeds,
  pages,
})
