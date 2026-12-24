import {
  vbulletin as vbulletinFeeds,
  vbulletinLegacy as vbulletinLegacyFeeds,
} from '../tables/feeds/vbulletin.js'
import {
  vbulletinLegacy as vbulletinLegacyPages,
  vbulletin as vbulletinPages,
} from '../tables/pages/vbulletin.js'
import { definePlatform } from '../utils/platforms.js'

export const vbulletin = definePlatform({
  feeds: vbulletinFeeds,
  pages: vbulletinPages,
})

export const vbulletinLegacy = definePlatform({
  feeds: vbulletinLegacyFeeds,
  pages: vbulletinLegacyPages,
})
