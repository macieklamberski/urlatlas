import { defineTable } from 'urlmason'
import { pageRows } from '../utils/rows.js'
import { uuidRegex } from '../utils/urls.js'

// A video is a uuid. The 2012 inline player also wrote `gJQA…` ids, which name no video the
// player knows.
const checks = { id: uuidRegex }

// The retired inline player and the video's page sit under the article's section, slug and date,
// and name the same video.
const embeds = pageRows([
  {
    key: 'video',
    main: 'https://www.washingtonpost.com/video/c/embed/{id}',
    aliases: [
      'https://www.washingtonpost.com/{section}/{slug}/{year}/{month}/{day}/{id}_inline.html',
      'https://www.washingtonpost.com/video/{section}/{slug}/{year}/{month}/{day}/{id}_video.html',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const washingtonpost = /* @__PURE__ */ defineTable(embeds, embedOptions)
