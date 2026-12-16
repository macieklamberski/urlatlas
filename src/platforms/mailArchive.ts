import { mailArchive as feeds } from '../feeds/mailArchive.js'
import { hosts, mailArchive as pages } from '../pages/mailArchive.js'
import { definePlatform } from '../utils/platforms.js'

export const mailArchive = definePlatform({
  hosts,
  feeds,
  pages,
})
