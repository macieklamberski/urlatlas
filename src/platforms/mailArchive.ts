import { mailArchive as feeds } from '../tables/feeds/mailArchive.js'
import { hosts, mailArchive as pages } from '../tables/pages/mailArchive.js'
import { definePlatform } from '../utils/platforms.js'

export const mailArchive = definePlatform({
  hosts,
  feeds,
  pages,
})
