import { misskey as feeds } from '../feeds/misskey.js'
import { misskey as pages } from '../pages/misskey.js'
import { definePlatform } from '../utils/platforms.js'

export const misskey = definePlatform({
  feeds,
  pages,
})
