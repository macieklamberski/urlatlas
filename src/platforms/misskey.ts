import { misskey as feeds } from '../tables/feeds/misskey.js'
import { misskey as pages } from '../tables/pages/misskey.js'
import { definePlatform } from '../utils/platforms.js'

export const misskey = definePlatform({
  feeds,
  pages,
})
