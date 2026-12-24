import { learnku as feeds } from '../tables/feeds/learnku.js'
import { hosts, learnku as pages } from '../tables/pages/learnku.js'
import { definePlatform } from '../utils/platforms.js'

export const learnku = definePlatform({
  hosts,
  feeds,
  pages,
})
