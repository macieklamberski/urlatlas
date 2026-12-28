import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { uuidRegex } from '../../utils/urls.js'

// A video is a uuid. The 2012 inline player also wrote `gJQA…` ids, which name no video the
// player knows.
const checks = { id: uuidRegex }

// The retired inline player and the video's page sit under the article's section, slug and date,
// and name the same video. The certificate of player.washingtonpost.com has expired, so no browser
// loads its https frames.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.washingtonpost.com/video/c/embed/{id}',
    aliases: [
      'https://player.washingtonpost.com/prod/powaEmbed.html?org=wapo&uuid={id}',
      'https://wapo.video-player.arcpublishing.com/prod/powaEmbed.html?org=wapo&uuid={id}',
      'https://www.washingtonpost.com/{section}/{slug}/{year}/{month}/{day}/{id}_inline.html',
      'https://www.washingtonpost.com/video/{section}/{slug}/{year}/{month}/{day}/{id}_video.html',
    ],
  },
])

const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const washingtonpost = defineEmbedUrls(embeds, embedOptions)
