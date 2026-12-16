import { opencartJournal as feeds } from '../feeds/opencartJournal.js'
import { opencartJournal as pages } from '../pages/opencartJournal.js'
import { definePlatform } from '../utils/platforms.js'

export const opencartJournal = definePlatform({
  feeds,
  pages,
})
