import { zenn as feeds } from '../feeds/zenn.js'
import { hosts, zenn as pages } from '../pages/zenn.js'
import { definePlatform } from '../utils/platforms.js'

export const zenn = definePlatform({
  hosts,
  feeds,
  pages,
})
