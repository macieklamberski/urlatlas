import { learnku as feeds } from '../feeds/learnku.js'
import { hosts, learnku as pages } from '../pages/learnku.js'
import { definePlatform } from '../utils/platforms.js'

export const learnku = definePlatform({
  hosts,
  feeds,
  pages,
})
