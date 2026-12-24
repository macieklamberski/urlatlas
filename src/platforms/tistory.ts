import { tistory as feeds } from '../tables/feeds/tistory.js'
import { hosts, tistory as pages } from '../tables/pages/tistory.js'
import { definePlatform } from '../utils/platforms.js'

export const tistory = definePlatform({
  hosts,
  feeds,
  pages,
})
