import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'

// m.ok.ru serves the same player and video page. odnoklassniki.ru, the network's old domain,
// answers 301 onto the same path on ok.ru.
const embedHosts = { exact: ['ok.ru', 'm.ok.ru', 'odnoklassniki.ru'] }

// The player answers 301 from `www` and from a trailing slash, and reads its route word in any
// case. The video page names the same video.
const embeds = embedRows([
  {
    key: 'video',
    main: 'https://ok.ru/videoembed/{id}',
    aliases: ['{scheme}://{host}/videoembed/{id}', '{scheme}://{host}/video/{id}'],
    page: 'https://ok.ru/video/{id}',
  },
])

// An embed keeps no parameter its rows do not name.
const embedOptions = {
  hosts: embedHosts,
  isQueryKept: false,
  lenient: { hostWww: true, textCase: true, trailingSlash: true },
}

export const odnoklassniki = /* @__PURE__ */ defineEmbedUrls(embeds, embedOptions)
