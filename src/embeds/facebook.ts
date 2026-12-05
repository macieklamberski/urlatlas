import { defineTable } from 'urlmason'
import { urlRows } from '../utils/rows.js'
import { digitsRegex } from '../utils/urls.js'

// A post lives on the apex and on www, m, web and business alike.
const embedHosts = {
  exact: [
    'facebook.com',
    'www.facebook.com',
    'm.facebook.com',
    'web.facebook.com',
    'business.facebook.com',
  ],
}

// The plugin's `href` names the video's page on any Facebook host.
const pageOriginRegex = /^https?:\/\/(?:(?:www|m|web|business)\.)?facebook\.com$/

const checks = { videoId: digitsRegex, origin: pageOriginRegex }

// The video plugin is the player, and plays a video named by its watch page as it plays it named
// by its page under the publisher. The watch page answers 302 to the publisher's page, and both
// refuse framing. The pre-plugin frame names the video in `video_id`, and the Flash player in the
// path. A video keeps where it starts.
const embeds = urlRows([
  {
    key: 'video',
    main: 'https://www.facebook.com/plugins/video.php?href=https://www.facebook.com/watch/?v={videoId}{&t}',
    aliases: [
      '{scheme}://{host}/plugins/video.php?href={origin}/watch/?v={videoId}{&t}',
      '{scheme}://{host}/plugins/video.php?href={origin}/{page}/videos/{videoId}/{&t}',
      '{scheme}://{host}/plugins/video.php?href={origin}/{page}/videos/{videoId}{&t}',
      '{scheme}://{host}/watch/?v={videoId}{&t}',
      '{scheme}://{host}/{page}/videos/{videoId}/',
      '{scheme}://{host}/{page}/videos/{videoId}',
      '{scheme}://{host}/video/embed?video_id={videoId}',
      '{scheme}://{host}/v/{videoId}',
    ],
  },
])

// A player keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
}

export const facebook = /* @__PURE__ */ defineTable(embeds, embedOptions)
