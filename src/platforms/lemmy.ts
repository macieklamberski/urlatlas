import { lemmy as feeds } from '../tables/feeds/lemmy.js'
import { lemmy as pages, sorts } from '../tables/pages/lemmy.js'
import { definePlatform } from '../utils/platforms.js'

export const lemmy = definePlatform({
  feeds,
  pages,
  values: { sort: sorts },
})
