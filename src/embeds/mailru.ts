import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex, wordDotOrHyphenRegex, wordRegex } from '../utils/urls.js'

// img.mail.ru served the Flash player, and the imgsmail.ru asset hosts answer 301 onto it.
const flashHosts = { exact: ['img.mail.ru'], subdomain: ['imgsmail.ru'] }

// A video id of the id player is digits, some with a minus in front.
const videoIdRegex = /^-?\d+$/
// The Flash player's `par` named its video on video.mail.ru or content.video.mail.ru.
const parOriginRegex = /^https?:\/\/(?:content\.)?video\.mail\.ru$/

// A video is named by its owner's type and name, an album and a counter. A name holds a dot, as an
// email domain, and an album a dot or a hyphen.
const checks = {
  videoId: videoIdRegex,
  type: wordRegex,
  user: wordDotOrHyphenRegex,
  album: wordDotOrHyphenRegex,
  counter: digitsRegex,
  duration: digitsRegex,
  player: wordRegex,
  parOrigin: parOriginRegex,
}

// The player answers 301 from `www` and from a trailing slash, and its route words are lowercase
// only. A video's page names the same video. videoapi.my.mail.ru answers 301 from its embed onto
// the player, and api.video.mail.ru served the same embed and has no DNS record today. The Flash
// players named the video in `movieSrc`, or in `par` with its counter and duration between `$`
// signs, and each video plays on the player today.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://my.mail.ru/{type}/{user}/video/embed/{album}/{counter}',
    aliases: [
      'https://videoapi.my.mail.ru/videos/embed/{type}/{user}/{album}/{counter}.html',
      'http://api.video.mail.ru/videos/embed/{type}/{user}/{album}/{counter}.html',
      '{scheme}://{host}/r/video2/{player}.swf?movieSrc={type}/{user}/{album}/{counter}',
      // biome-ignore lint/suspicious/noTemplateCurlyInString: The `$` is `par`'s separator.
      '{scheme}://{host}/r/video2/{player}.swf?par={parOrigin}/{type}/{user}/{album}/${counter}$0${duration}',
      // biome-ignore lint/suspicious/noTemplateCurlyInString: The `$` is `par`'s separator.
      '{scheme}://{host}/r/video/{player}.swf?par={parOrigin}/{type}/{user}/{album}/${counter}$0${duration}',
    ],
    page: 'https://my.mail.ru/{type}/{user}/video/{album}/{counter}.html',
  },
  {
    key: 'video',
    main: 'https://my.mail.ru/video/embed/{videoId}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: flashHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const mailru = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
