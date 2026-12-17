import { tistory as feeds } from '../feeds/tistory.js'
import { hosts, tistory as pages } from '../pages/tistory.js'
import { definePlatform } from '../utils/platforms.js'

export const tistory = definePlatform({
  hosts,
  feeds,
  pages,
})
