import { serendipity as feeds } from '../tables/feeds/serendipity.js'
import { serendipity as pages } from '../tables/pages/serendipity.js'
import { definePlatform } from '../utils/platforms.js'

export const serendipity = definePlatform({
  feeds,
  pages,
})
