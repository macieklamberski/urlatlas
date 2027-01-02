import { obsidianCommunity as feeds } from '../tables/feeds/obsidianCommunity.js'
import { hosts, obsidianCommunity as pages } from '../tables/pages/obsidianCommunity.js'
import { definePlatform } from '../utils/platforms.js'

export const obsidianCommunity = definePlatform({
  hosts,
  feeds,
  pages,
})
