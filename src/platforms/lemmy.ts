import { lemmy as feeds } from '../feeds/lemmy.js'
import { lemmy as pages, sorts } from '../pages/lemmy.js'
import { definePlatform } from '../utils/platforms.js'

export const lemmy = definePlatform({
  feeds,
  pages,
  values: { sort: sorts },
})
