import { isLocaleOrRegion } from 'trousse'
import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { videoIdRegex } from '../pages/dailymotion.js'

// The embed route serves on each country host. Listed one by one: dailymotion.de is no
// Dailymotion host. The kids, beta, yacast, betaplayer and openvideo hosts served the player
// until they were retired, and old posts still carry them: a retired host reads as the player it
// named, and the main URL writes the one that plays.
const embedHosts = {
  exact: [
    'dailymotion.com',
    'dailymotion.co.uk',
    'dailymotion.es',
    'dailymotion.fr',
    'dailymotion.it',
    'kids.dailymotion.com',
    'beta.dailymotion.com',
    'yacast.dailymotion.com',
    'betaplayer.dailymotion.com',
    'openvideo.dailymotion.com',
  ],
}

const checks = { language: isLocaleOrRegion, id: videoIdRegex }

// The parameters a video player keeps: where it starts, whether it loops, and the playlist it
// plays in.
const videoQuery = '{?startTime,loop,playlist}'
// The same parameters behind the `video` a row writes itself.
const videoAltQuery = '{&startTime,loop,playlist}'

// The embed route answers 302 to geo.dailymotion.com/player.html, which answers 403 off
// Dailymotion's allowlist. The player id `xpiw2`, the one in Dailymotion's documentation, plays
// anywhere. The video rows sit above the playlist rows, so a video inside a playlist is a video.
// A video or playlist page plays the same video in a frame, and `dai.ly` answers 301 to the video
// page. A two- or three-letter language in front of the route names the same video.
const embeds = embedRows([
  {
    key: 'video',
    main: `https://geo.dailymotion.com/player/xpiw2.html?video={id}${videoAltQuery}`,
    aliases: [
      `https://geo.dailymotion.com/player.html?video={id}${videoAltQuery}`,
      `https://geo.dailymotion.com/player/{player}.html?video={id}${videoAltQuery}`,
      `{scheme}://{host}/embed/video/{id}_{slug}${videoQuery}`,
      `{scheme}://{host}/embed/video/{id}${videoQuery}`,
      `{scheme}://{host}/embed/{language}/video/{id}${videoQuery}`,
      `{scheme}://{host}/swf/{id}_{slug}${videoQuery}`,
      `{scheme}://{host}/swf/{id}${videoQuery}`,
      `{scheme}://{host}/swf/video/{id}_{slug}${videoQuery}`,
      `{scheme}://{host}/swf/video/{id}${videoQuery}`,
      '{scheme}://{host}/swf/{id}&{settings}',
      '{scheme}://{host}/swf/video/{id}&{settings}',
      `{scheme}://{host}/embed?video={id}${videoAltQuery}`,
      `{scheme}://{host}/video/{id}_{slug}${videoQuery}`,
      `{scheme}://{host}/video/{id}${videoQuery}`,
      `{scheme}://{host}/{language}/video/{id}_{slug}${videoQuery}`,
      `{scheme}://{host}/{language}/video/{id}${videoQuery}`,
      `https://dai.ly/{id}${videoQuery}`,
    ],
    page: { main: 'https://www.dailymotion.com/video/{id}' },
  },
  {
    key: 'playlist',
    main: 'https://geo.dailymotion.com/player/xpiw2.html?playlist={id}',
    aliases: [
      'https://geo.dailymotion.com/player.html?playlist={id}_{slug}',
      'https://geo.dailymotion.com/player.html?playlist={id}',
      'https://geo.dailymotion.com/player/{player}.html?playlist={id}',
      '{scheme}://{host}/embed/playlist/{id}_{slug}',
      '{scheme}://{host}/embed/playlist/{id}',
      '{scheme}://{host}/embed/{language}/playlist/{id}_{slug}',
      '{scheme}://{host}/embed/{language}/playlist/{id}',
      '{scheme}://{host}/playlist/{id}_{slug}',
      '{scheme}://{host}/playlist/{id}',
      '{scheme}://{host}/{language}/playlist/{id}_{slug}',
      '{scheme}://{host}/{language}/playlist/{id}',
    ],
    page: { main: 'https://www.dailymotion.com/playlist/{id}' },
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const dailymotion = defineEmbedUrls(embeds, embedOptions)
