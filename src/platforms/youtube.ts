import { youtube as youtubeEmbeds } from '../embeds/youtube.js'
import { youtube as feeds } from '../feeds/youtube.js'
import { hosts, youtube as pages } from '../pages/youtube.js'
import { definePlatform } from '../utils/platforms.js'

export const youtube = definePlatform({
  hosts,
  feeds,
  pages,
  embeds: youtubeEmbeds,
})
