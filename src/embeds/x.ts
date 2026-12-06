import { defineEmbedUrls } from '../utils/embeds.js'
import { embedRows } from '../utils/rows.js'
import { digitsRegex, versionRegex, wordRegex } from '../utils/urls.js'

// A post's status page also answers on the mobile host.
const embedHosts = { exact: ['x.com', 'twitter.com', 'mobile.twitter.com'] }

// A post id is digits and a handle word characters. The retired card frame names its version as
// `v1`.
const checks = { id: digitsRegex, handle: wordRegex, version: versionRegex }

// The embed is platform.twitter.com, which platform.x.com answers 302 to. A status page under any
// handle, or under none, names the same post, and the 2015 to 2017 video and card frames do too:
// they answer a stub or 404 today, and old posts still carry them. A status page answers 307 from
// a photo or video view behind it, as `/photo/1`, to the post. RebelMouse frames a post on its
// publisher's own site by `id` alone, and nothing in that host names X, so it reads on any host.
// The page takes `i` for the handle, which x.com answers 307 onto the post under its handle.
const embeds = embedRows([
  {
    key: 'post',
    main: 'https://platform.twitter.com/embed/Tweet.html?id={id}',
    aliases: [
      'https://platform.x.com/embed/Tweet.html?id={id}',
      'https://platform.twitter.com/embed/index.html?id={id}',
      'https://platform.x.com/embed/index.html?id={id}',
      '{scheme}://{host}/{handle}/status/{id}',
      '{scheme}://{host}/{handle}/statuses/{id}',
      '{scheme}://{host}/{handle}/status/{id}{/tail*}',
      '{scheme}://{host}/status/{id}',
      '{scheme}://{host}/statuses/{id}',
      '{scheme}://{host}/i/web/status/{id}',
      '{scheme}://{host}/i/videos/tweet/{id}',
      '{scheme}://{host}/i/videos/{id}',
      '{scheme}://{host}/i/cards/tfw/{version}/{id}',
      '{scheme}://{host}/res/community/twitter_embed/?id={id}',
    ],
    page: 'https://x.com/i/status/{id}',
  },
])

const embedOptions = {
  hosts: embedHosts,
  checks,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const x = defineEmbedUrls(embeds, embedOptions)
