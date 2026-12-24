import { youtube as youtubeEmbeds } from '../tables/embeds/youtube.js'
import { youtube as feeds } from '../tables/feeds/youtube.js'
import { hosts, youtube as pages } from '../tables/pages/youtube.js'
import { definePlatform } from '../utils/platforms.js'

export const youtube = definePlatform({
  hosts,
  feeds,
  pages,
  embeds: youtubeEmbeds,
})
