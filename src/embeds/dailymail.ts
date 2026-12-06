import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// Each edition's host serves the same player and answers 301 onto the reader's own edition, so a
// rewrite keeps the edition it was given. The player answers 404 without `.html` and for the route
// in capitals. The video page `/video/{channel}/video-{id}/{slug}.html` names the same video, and
// `/video/video-{id}.html` answers 301 onto it.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://www.dailymail.co.uk/embed/video/{id}.html',
    aliases: ['https://www.dailymail.co.uk/video/{channel}/video-{id}/{slug}.html'],
    page: 'https://www.dailymail.co.uk/video/video-{id}.html',
  },
  {
    key: 'video',
    main: 'https://www.dailymail.com/embed/video/{id}.html',
    aliases: ['https://www.dailymail.com/video/{channel}/video-{id}/{slug}.html'],
    page: 'https://www.dailymail.com/video/video-{id}.html',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  isQueryKept: false,
  isFragmentKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const dailymail = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
