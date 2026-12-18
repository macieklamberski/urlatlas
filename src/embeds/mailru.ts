import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex, signedDigitsRegex, wordDotOrHyphenRegex, wordRegex } from '../utils/urls.js'

// img.mail.ru served the Flash player, and the imgsmail.ru asset hosts answer 301 onto it.
const embedHosts = {
  exact: [
    'my.mail.ru',
    'videoapi.my.mail.ru',
    'api.video.mail.ru',
    'video.mail.ru',
    'content.video.mail.ru',
    'img.mail.ru',
  ],
  subdomain: ['imgsmail.ru'],
}

// A video is named by its owner's type and name, an album and a counter. A name holds a dot, as an
// email domain, and an album a dot or a hyphen.
const checks = {
  videoId: signedDigitsRegex, // A video id of the id player is digits, some with a minus in front
  type: wordRegex,
  user: wordDotOrHyphenRegex,
  album: wordDotOrHyphenRegex,
  counter: digitsRegex,
  duration: digitsRegex,
  player: wordRegex,
}

// The player answers 301 from `www` and from a trailing slash, and its route words are lowercase
// only. A video's page names the same video. videoapi.my.mail.ru answers 301 from its embed onto
// the player, and api.video.mail.ru served the same embed and has no DNS record today. The Flash
// players named the video in `movieSrc`, and each video plays on the player today. Its file on
// video.mail.ru or content.video.mail.ru names it with its counter and duration between `$` signs.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://my.mail.ru/{type}/{user}/video/embed/{album}/{counter}',
    aliases: [
      'https://videoapi.my.mail.ru/videos/embed/{type}/{user}/{album}/{counter}.html',
      'http://api.video.mail.ru/videos/embed/{type}/{user}/{album}/{counter}.html',
      '{scheme}://{host}/r/video2/{player}.swf?movieSrc={type}/{user}/{album}/{counter}',
      // biome-ignore lint/suspicious/noTemplateCurlyInString: The `$` is the file's separator.
      'https://video.mail.ru/{type}/{user}/{album}/${counter}$0${duration}',
      // biome-ignore lint/suspicious/noTemplateCurlyInString: The `$` is the file's separator.
      'https://content.video.mail.ru/{type}/{user}/{album}/${counter}$0${duration}',
    ],
    page: { main: 'https://my.mail.ru/{type}/{user}/video/{album}/{counter}.html' },
  },
  {
    key: 'video',
    main: 'https://my.mail.ru/video/embed/{videoId}',
  },
  // The Flash players' `par` holds the URL of the video's file.
  {
    key: 'video',
    main: '{scheme}://{host}/r/video2/{player}.swf{?par}',
    aliases: ['{scheme}://{host}/r/video/{player}.swf{?par}'],
    unwrap: 'par',
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { hostWww: true, trailingSlash: true },
}

export const mailru = defineEmbedUrls(embeds, embedOptions)
