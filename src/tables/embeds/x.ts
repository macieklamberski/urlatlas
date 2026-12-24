import { defineEmbedUrls } from '../../utils/embeds.js'
import { embedRows } from '../../utils/rows.js'
import { digitsRegex, versionRegex, wordRegex } from '../../utils/urls.js'

// Nitter is self-hosted, so its instances cannot be listed: `nitter` is read as a whole host label,
// never as a substring, which would claim theordinaryknitter.net.
const nitterHostRegex = /^(?:.+\.)?nitter\..+$/

// A post's status page also answers on the mobile hosts, which redirect to x.com. The mirrors
// republish a post at the same path under its id, and fxtwitter, fixupx, fixvx and twittpr send a
// browser to x.com themselves.
const embedHosts = {
  exact: [
    'x.com',
    'twitter.com',
    'mobile.x.com',
    'm.x.com',
    'mobile.twitter.com',
    'm.twitter.com',
    nitterHostRegex,
    'xcancel.com', // Nitter
    'fxtwitter.com',
    'vxtwitter.com',
    'fixupx.com',
    'fixvx.com',
    'twittpr.com',
  ],
}

// A post id is digits and a handle word characters. The retired card frame names its version as
// `v1`.
const checks = { id: digitsRegex, handle: wordRegex, version: versionRegex }

// The embed is platform.twitter.com, which platform.x.com answers 302 to. A status page under any
// handle, or under none, names the same post, and the 2015 to 2017 video and card frames do too:
// they answer a stub or 404 today, and old posts still carry them. A status page answers 307 from
// a photo or video view behind it, as `/photo/1`, to the post.
// The 2010 site kept the path in the fragment, behind `#!`. The page takes `i` for the handle,
// which x.com answers 307 onto the post under its handle.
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
      '{scheme}://{host}/#!/{handle}/status/{id}',
      '{scheme}://{host}/#!/{handle}/statuses/{id}',
      '{scheme}://{host}/status/{id}',
      '{scheme}://{host}/statuses/{id}',
      '{scheme}://{host}/i/web/status/{id}',
      '{scheme}://{host}/i/videos/tweet/{id}',
      '{scheme}://{host}/i/videos/{id}',
      '{scheme}://{host}/i/cards/tfw/{version}/{id}',
    ],
    page: {
      main: 'https://x.com/i/status/{id}',
      aliases: [
        '{scheme}://{host}/#!/{handle}/status/{id}',
        '{scheme}://{host}/#!/{handle}/statuses/{id}',
      ],
    },
  },
])

// A Nitter status link ends on `#m`, which the player does not read.
const embedOptions = {
  hosts: embedHosts,
  checks,
  isFragmentKept: false,
  isQueryKept: false,
  lenient: { ampersandEntity: true, hostWww: true, textCase: true, trailingSlash: true },
}

export const x = defineEmbedUrls(embeds, embedOptions)
