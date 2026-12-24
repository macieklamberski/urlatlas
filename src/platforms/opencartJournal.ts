import { opencartJournal as feeds } from '../tables/feeds/opencartJournal.js'
import { opencartJournal as pages } from '../tables/pages/opencartJournal.js'
import { definePlatform } from '../utils/platforms.js'

export const opencartJournal = definePlatform({
  feeds,
  pages,
})
